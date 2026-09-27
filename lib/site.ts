/**
 * Site-wide identity strings.
 *
 * Kept in their own module so both the root layout and the generated
 * Open Graph image can import them without pulling in any content config.
 */

export const SITE_NAME = "Happy Birthday, Peace Ayomide Oloyede";

/** Short display forms, for places with a tight line to fit (e.g. the OG card). */
export const SITE_TITLE = "Happy Birthday";
export const SITE_NAME_FULL = "Peace Ayomide Oloyede";

export const SITE_DESCRIPTION =
  "A little birthday surprise for Peace Ayomide Oloyede. Made with care, just for today.";

/**
 * Absolute base URL used for metadata / OG tags.
 * Set NEXT_PUBLIC_SITE_URL in the deployment environment; the localhost
 * fallback keeps dev and preview builds from emitting broken OG links.
 */
export function getSiteUrl(): URL {
  const configured =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";
  try {
    return new URL(configured);
  } catch {
    return new URL("http://localhost:3000");
  }
}
