/**
 * Birthday-wish storage.
 *
 * Wishes are written to Cloudinary (already wired for this site's photos and
 * music) as one small raw asset per wish. Appending - rather than rewriting a
 * single JSON file - means two people sending wishes at the same moment can
 * never overwrite each other, and nothing is lost between serverless cold
 * starts.
 *
 * Reads are cheap: the Admin API listing returns every asset id + version in
 * one call, and each asset's contents are fetched only when they first appear
 * (then kept in a per-instance cache). A poll of an unchanged wall costs a
 * single request.
 */

const CLOUD = process.env.CLOUDINARY_CLOUD_NAME || "szlkemsa";
const API_KEY = process.env.CLOUDINARY_API_KEY;
const API_SECRET = process.env.CLOUDINARY_API_SECRET;

const PREFIX = "wishes/";
const MAX_NAME_LENGTH = 60;
const MAX_MESSAGE_LENGTH = 400;

export interface Wish {
  id: string;
  name: string;
  message: string;
  createdAt: string;
}

export class WishesConfigError extends Error {}

function requireConfig(): { key: string; secret: string } {
  if (!API_KEY || !API_SECRET) {
    throw new WishesConfigError(
      "CLOUDINARY_API_KEY / CLOUDINARY_API_SECRET are not set in this environment."
    );
  }
  return { key: API_KEY, secret: API_SECRET };
}

function basicAuth(key: string, secret: string): string {
  return "Basic " + Buffer.from(`${key}:${secret}`).toString("base64");
}

/** id -> parsed wish, keyed by asset version so a re-upload is re-read. */
const cache = new Map<string, { version: number; wish: Wish }>();

/** Accept a name/message, normalise it, and reject anything we will not store. */
export function normaliseWish(
  name: unknown,
  message: unknown
): { name: string; message: string } {
  const clean = (value: unknown) => {
    if (typeof value !== "string") return "";
    const text = value.replace(/\r\n?/g, "\n");
    let out = "";
    for (const ch of text) {
      const code = ch.codePointAt(0) || 0;
      // Line breaks survive so the wall can render a wish the way it was typed;
      // every other control character becomes an ordinary space.
      out += code === 10 ? "\n" : code < 32 || code === 127 ? " " : ch;
    }
    return out
      .replace(/[^\S\n]+/g, " ")
      .replace(/ *\n( *)/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  };

  const safeName = clean(name).slice(0, MAX_NAME_LENGTH);
  const safeMessage = clean(message).slice(0, MAX_MESSAGE_LENGTH);

  if (!safeName) throw new Error("A name is required.");
  if (!safeMessage) throw new Error("A message is required.");

  return { name: safeName, message: safeMessage };
}

/** Append one wish. Returns the stored record. */
export async function addWish(name: string, message: string): Promise<Wish> {
  const { key, secret } = requireConfig();

  const stamp = Date.now();
  const random = Math.random().toString(36).slice(2, 8);
  const id = `w-${stamp}-${random}`;
  const createdAt = new Date(stamp).toISOString();

  const payload = JSON.stringify({ name, message, createdAt });

  const form = new FormData();
  form.set("file", new Blob([payload], { type: "application/json" }), `${id}.json`);
  form.set("public_id", `${PREFIX}${id}`);
  form.set("type", "upload");
  form.set("overwrite", "false");

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD}/raw/upload`,
    {
      method: "POST",
      headers: { Authorization: basicAuth(key, secret) },
      body: form,
      cache: "no-store",
    }
  );

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(`Wish upload failed (${response.status}): ${detail.slice(0, 200)}`);
  }

  return { id, name, message, createdAt };
}

interface ListedResource {
  public_id: string;
  version?: number;
  created_at?: string;
  bytes?: number;
}

async function readWish(resource: ListedResource): Promise<Wish | null> {
  const id = resource.public_id.slice(PREFIX.length).replace(/\.json$/, "");
  const version = resource.version || 0;

  const cached = cache.get(id);
  if (cached && cached.version === version) return cached.wish;

  const url = `https://res.cloudinary.com/${CLOUD}/raw/upload/v${version}/${resource.public_id}`;
  try {
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) return null;
    const text = await response.text();
    const parsed = JSON.parse(text) as Partial<Wish>;
    if (
      typeof parsed.name !== "string" ||
      typeof parsed.message !== "string" ||
      !parsed.name ||
      !parsed.message
    ) {
      return null;
    }
    const wish: Wish = {
      id,
      name: parsed.name,
      message: parsed.message,
      createdAt:
        typeof parsed.createdAt === "string" && parsed.createdAt
          ? parsed.createdAt
          : resource.created_at || "",
    };
    cache.set(id, { version, wish });
    return wish;
  } catch {
    return null;
  }
}

/** List wishes, newest first. */
export async function listWishes(): Promise<Wish[]> {
  const { key, secret } = requireConfig();

  const url = new URL(`https://api.cloudinary.com/v1_1/${CLOUD}/resources/raw`);
  url.searchParams.set("type", "upload");
  url.searchParams.set("prefix", PREFIX);
  url.searchParams.set("max_results", "200");
  url.searchParams.set("sort_by", "created_at");
  url.searchParams.set("direction", "desc");

  const response = await fetch(url, {
    headers: { Authorization: basicAuth(key, secret) },
    cache: "no-store",
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(`Wish listing failed (${response.status}): ${detail.slice(0, 200)}`);
  }

  const data = (await response.json()) as { resources?: ListedResource[] };

  const resources = (data.resources || []).filter((resource) =>
    resource.public_id.startsWith(PREFIX)
  );

  // Fetch the contents of anything we have not seen at this version yet.
  const wishes = await Promise.all(resources.map((resource) => readWish(resource)));

  return wishes
    .filter((wish): wish is Wish => wish !== null)
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}
