import type { ImageLoaderProps } from "next/image";

const CLOUDINARY_HOST = "res.cloudinary.com";

/** Matches a Cloudinary transformation segment such as `w_1200,q_auto,f_auto`. */
const TRANSFORMS_SEGMENT = /^[a-z]{1,3}_/i;

/**
 * `next/image` loader backed by Cloudinary.
 *
 * Media URLs live in the content config as full Cloudinary delivery URLs that
 * already carry a `w_`/`q_` transformation. When `next/image` asks for a
 * different width (to build a responsive `srcset`) this loader rewrites those
 * transformation parameters instead of re-encoding the file, so the CDN stays
 * the image optimiser and nothing is shipped twice.
 *
 * Non-Cloudinary sources (e.g. a local `/public` file) are passed through
 * untouched.
 */
export default function cloudinaryLoader({
  src,
  width,
  quality,
}: ImageLoaderProps): string {
  if (!src.startsWith("http")) return src;

  let url: URL;
  try {
    url = new URL(src);
  } catch {
    return src;
  }

  if (url.hostname !== CLOUDINARY_HOST) return src;

  const segments = url.pathname.split("/").filter(Boolean);
  const uploadIndex = segments.indexOf("upload");
  if (uploadIndex === -1 || uploadIndex === segments.length - 1) return src;
  if (uploadIndex === 0) return src;

  // Only `image` delivery is a responsive pipeline. Video posters, audio and
  // raw files carry their own extraction flags (`so_0`, `f_jpg`, …) that must
  // survive untouched — rewriting them for a width variant breaks the URL.
  if (segments[uploadIndex - 1] !== "image") return src;

  // `.../<cloud-name>/<type>/upload/<transforms?>/<public-id>`
  const prefix = segments.slice(0, uploadIndex + 1).join("/");
  const tail = segments.slice(uploadIndex + 1);
  if (tail.length === 0) return src;

  // Leading segments that look like transformations (`w_…`, `f_auto`, …) are
  // dropped and replaced. Cloudinary allows several, one per pipeline stage.
  let idStart = 0;
  while (idStart < tail.length && TRANSFORMS_SEGMENT.test(tail[idStart])) {
    idStart += 1;
  }
  const publicId = tail.slice(idStart).join("/");

  if (!publicId) return src;

  // A Cloudinary URL packs every parameter into one comma-separated path
  // segment (`w_810,h_1013,c_pad,…`), so the segment has to be split again
  // before its parameters can be read back.
  const sourceParams = new Map<string, string>();
  for (const segment of tail.slice(0, idStart)) {
    for (const token of segment.split(",")) {
      const split = token.indexOf("_");
      if (split === -1) continue;
      sourceParams.set(token.slice(0, split), token.slice(split + 1));
    }
  }

  const targetWidth = Math.round(width);
  const transforms = [`w_${targetWidth}`];

  // Pad requests keep their aspect ratio and their padding colour: the source
  // declares the box it was padded into (`w_`/`h_`), and each responsive
  // variant scales that box rather than dropping it. Without this the artwork
  // would fall back to width-only delivery and be cropped in the browser —
  // which is exactly what padding is there to prevent.
  const sourceWidth = Number(sourceParams.get("w"));
  const sourceHeight = Number(sourceParams.get("h"));
  const isPadded = sourceParams.get("c") === "pad";
  if (isPadded && sourceWidth > 0 && sourceHeight > 0) {
    transforms.push(`h_${Math.round((targetWidth * sourceHeight) / sourceWidth)}`);
    transforms.push("c_pad");
    transforms.push(`b_${sourceParams.get("b") || "auto"}`);
  }

  transforms.push(`q_${quality ?? "auto"}`);
  transforms.push("f_auto");
  transforms.push("fl_progressive.sanitize");

  return `https://${url.hostname}/${prefix}/${transforms.join(",")}/${publicId}`;
}
