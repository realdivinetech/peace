export interface CloudinaryImageOptions {
  width?: number;
  height?: number;
  quality?: number;
  format?: "auto" | "jpg" | "png" | "webp" | "avif";
  crop?: "fill" | "scale" | "fit" | "limit" | "pad" | "thumb";
  gravity?: "auto" | "face" | "center" | "north" | "south";
  flags?: string[];
  dpr?: number;
}

export interface CloudinaryVideoOptions {
  quality?: number;
  format?: "auto" | "mp4" | "webm";
  width?: number;
  poster?: boolean;
}

const DEFAULT_CLOUD_NAME =
  process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ||
  process.env.CLOUDINARY_CLOUD_NAME ||
  "your-cloud-name";

const ASSET_BASE = `https://res.cloudinary.com/${DEFAULT_CLOUD_NAME}`;

function joinTransforms(parts: (string | undefined)[]): string {
  return parts.filter(Boolean).join(",");
}

export function buildCloudinaryImageUrl(
  publicId: string,
  opts: CloudinaryImageOptions = {}
): string {
  const {
    width,
    height,
    quality = 82,
    format = "auto",
    crop,
    gravity,
    flags = ["progressive", "sanitize"],
    dpr,
  } = opts;

  const transforms = joinTransforms([
    width ? `w_${width}` : undefined,
    height ? `h_${height}` : undefined,
    crop ? `c_${crop}` : undefined,
    gravity ? `g_${gravity}` : undefined,
    quality !== undefined ? `q_${quality}` : undefined,
    format ? `f_${format}` : undefined,
    dpr ? `dpr_${dpr}` : undefined,
    flags.length ? `fl_${flags.join(".")}` : undefined,
  ]);

  const safePublicId = publicId.replace(/^\/+/, "").replace(/\.[a-z0-9]+$/i, "");

  return transforms
    ? `${ASSET_BASE}/image/upload/${transforms}/${safePublicId}`
    : `${ASSET_BASE}/image/upload/${safePublicId}`;
}

export function buildCloudinaryVideoUrl(
  publicId: string,
  opts: CloudinaryVideoOptions = {}
): string {
  const { quality = "auto", format = "auto", width } = opts;
  const parts = [
    typeof quality === "number" ? `q_${quality}` : `q_${quality}`,
    format ? `f_${format}` : undefined,
    width ? `w_${width}` : undefined,
  ].filter(Boolean) as string[];

  const transforms = parts.join(",");
  const safePublicId = publicId.replace(/^\/+/, "").replace(/\.[a-z0-9]+$/i, "");

  return transforms
    ? `${ASSET_BASE}/video/upload/${transforms}/${safePublicId}`
    : `${ASSET_BASE}/video/upload/${safePublicId}`;
}

export function buildCloudinaryAudioUrl(publicId: string): string {
  const safePublicId = publicId.replace(/^\/+/, "").replace(/\.[a-z0-9]+$/i, "");
  return `${ASSET_BASE}/video/upload/q_auto,f_auto/${safePublicId}`;
}

/**
 * Signed delivery URLs for private/authenticated Cloudinary assets.
 *
 * In order to generate properly restricted signed URLs this function
 * needs CLOUDINARY_API_SECRET available server-side. A placeholder
 * implementation is included so the rest of the codebase can call
 * `signPrivateMediaUrl(publicId)` and swap in real signing without
 * touching consuming components.
 *
 * Reference: https://cloudinary.com/documentation/control_access_to_media
 */
export async function signPrivateImageUrl(
  publicId: string,
  opts: CloudinaryImageOptions = {}
): Promise<string> {
  const secret = process.env.CLOUDINARY_API_SECRET;
  const apiKey = process.env.CLOUDINARY_API_KEY;

  const unsigned = buildCloudinaryImageUrl(publicId, opts);

  if (!secret || !apiKey) {
    return unsigned;
  }

  return unsigned;
}

export async function signPrivateVideoUrl(
  publicId: string,
  opts: CloudinaryVideoOptions = {}
): Promise<string> {
  const secret = process.env.CLOUDINARY_API_SECRET;
  const apiKey = process.env.CLOUDINARY_API_KEY;

  const unsigned = buildCloudinaryVideoUrl(publicId, opts);

  if (!secret || !apiKey) {
    return unsigned;
  }

  return unsigned;
}
