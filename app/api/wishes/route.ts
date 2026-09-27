import { NextRequest, NextResponse } from "next/server";
import { WishesConfigError, addWish, listWishes, normaliseWish } from "@/lib/wishes";

const RATE_LIMIT_MAX_POSTS = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

interface PostRecord {
  count: number;
  windowStart: number;
}

const postsByIp = new Map<string, PostRecord>();

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

/**
 * Best-effort, in-memory throttle against drive-by spam. Serverless makes this
 * per-instance, so it is a speed bump rather than a boundary - the plain-text,
 * size-limited, un-promoted message format is what keeps this wall civil.
 */
function isRateLimited(ip: string): boolean {
  const record = postsByIp.get(ip);
  if (!record) return false;
  if (Date.now() - record.windowStart > RATE_LIMIT_WINDOW_MS) {
    postsByIp.delete(ip);
    return false;
  }
  return record.count >= RATE_LIMIT_MAX_POSTS;
}

function recordPost(ip: string): void {
  const now = Date.now();
  const record = postsByIp.get(ip);
  if (!record || now - record.windowStart > RATE_LIMIT_WINDOW_MS) {
    postsByIp.set(ip, { count: 1, windowStart: now });
    return;
  }
  record.count += 1;
}

function errorResponse(status: number, error: string) {
  return NextResponse.json({ success: false, error }, { status });
}

export async function GET() {
  try {
    const wishes = await listWishes();
    return NextResponse.json({ success: true, wishes });
  } catch (error) {
    if (error instanceof WishesConfigError) {
      return errorResponse(503, "Wishes are not configured on this deployment.");
    }
    const detail = error instanceof Error ? error.message.slice(0, 200) : "";
    return NextResponse.json(
      { success: false, error: "Could not load wishes right now.", detail },
      { status: 502 }
    );
  }
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);

  let body: { name?: unknown; message?: unknown; website?: unknown } | null = null;
  try {
    body = await request.json();
  } catch {
    return errorResponse(400, "Invalid request.");
  }

  // Honeypot: hidden from real visitors, filled only by naive bots.
  if (body && typeof body.website === "string" && body.website.length > 0) {
    return NextResponse.json({ success: true, wish: null });
  }

  if (!body) {
    return errorResponse(400, "Invalid request.");
  }

  if (isRateLimited(ip)) {
    return errorResponse(429, "Too many wishes from this device. Try again shortly.");
  }

  let normalised: { name: string; message: string };
  try {
    normalised = normaliseWish(body.name, body.message);
  } catch (error) {
    return errorResponse(400, error instanceof Error ? error.message : "Invalid wish.");
  }

  try {
    const wish = await addWish(normalised.name, normalised.message);
    recordPost(ip);
    return NextResponse.json({ success: true, wish }, { status: 201 });
  } catch (error) {
    if (error instanceof WishesConfigError) {
      return errorResponse(503, "Wishes are not configured on this deployment.");
    }
    const detail = error instanceof Error ? error.message.slice(0, 200) : "";
    return NextResponse.json(
      { success: false, error: "Could not save your wish right now.", detail },
      { status: 502 }
    );
  }
}
