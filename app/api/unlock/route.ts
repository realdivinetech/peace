import { NextRequest, NextResponse } from "next/server";
import {
  GENERIC_ERROR,
  UNLOCK_SUCCESS_REDIRECT,
  comparePassword,
} from "@/lib/auth-shared";
import { getExpectedPassword, withAuthCookie } from "@/lib/auth";

const RATE_LIMIT_MAX_FAILURES = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

interface FailureRecord {
  count: number;
  windowStart: number;
}

/**
 * Best-effort, in-memory throttle.
 *
 * NOTE: this only counts FAILED attempts. Counting every request would lock
 * the owner out after their fifth *successful* unlock, which is exactly what
 * a gift site should never do. On serverless this store is per-instance, so it
 * is a speed bump against casual guessing, not a security boundary — the
 * password itself is the boundary.
 */
const failuresByIp = new Map<string, FailureRecord>();

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const record = failuresByIp.get(ip);
  if (!record) return false;
  if (Date.now() - record.windowStart > RATE_LIMIT_WINDOW_MS) {
    failuresByIp.delete(ip);
    return false;
  }
  return record.count >= RATE_LIMIT_MAX_FAILURES;
}

function recordFailure(ip: string): void {
  const now = Date.now();
  const record = failuresByIp.get(ip);
  if (!record || now - record.windowStart > RATE_LIMIT_WINDOW_MS) {
    failuresByIp.set(ip, { count: 1, windowStart: now });
    return;
  }
  record.count += 1;
}

function clearFailures(ip: string): void {
  failuresByIp.delete(ip);
}

function fail(status: number) {
  return NextResponse.json({ success: false, error: GENERIC_ERROR }, { status });
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);

  let body: { password?: unknown } | null = null;
  try {
    body = await request.json();
  } catch {
    return fail(400);
  }

  if (!body || typeof body.password !== "string" || body.password.length === 0) {
    return fail(400);
  }

  const expected = getExpectedPassword();
  if (!expected) {
    return fail(500);
  }

  // The correct password is ALWAYS honoured, even while the throttle is
  // engaged. A gift site must not lock the recipient out of their own
  // surprise because they mistyped the password a few times. The throttle
  // still blocks unlimited *wrong* guesses, which is its actual job.
  if (!comparePassword(body.password, expected)) {
    if (isRateLimited(ip)) {
      return fail(429);
    }
    recordFailure(ip);
    return fail(401);
  }

  clearFailures(ip);

  return withAuthCookie(
    NextResponse.json({ success: true, redirect: UNLOCK_SUCCESS_REDIRECT })
  );
}

export async function GET() {
  return NextResponse.json(
    { success: false, error: GENERIC_ERROR },
    { status: 405, headers: { Allow: "POST" } }
  );
}
