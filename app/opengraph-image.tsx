import { ImageResponse } from "next/og";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

export const alt = `${SITE_NAME} — ${SITE_DESCRIPTION}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Open Graph card, rendered on demand by Next.js.
 *
 * Generated rather than shipped as a binary so the card always matches the
 * site copy and there is no placeholder image to forget to replace.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 28,
          backgroundColor: "#2A1654",
          backgroundImage:
            "linear-gradient(135deg, #180B34 0%, #2A1654 35%, #3E2278 65%, #5531A3 100%)",
          padding: 80,
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 112,
            height: 112,
            borderRadius: 999,
            border: "2px solid #C9A961",
            color: "#E2CFA0",
            fontSize: 52,
            lineHeight: 1,
          }}
        >
          &#10084;&#65039;
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 68,
            lineHeight: 1.1,
            color: "#FBF7F2",
            fontWeight: 600,
            letterSpacing: "-0.02em",
          }}
        >
          {SITE_NAME}
        </div>

        <div style={{ display: "flex", width: 160, height: 2, backgroundColor: "#C9A961" }} />

        <div
          style={{
            display: "flex",
            fontSize: 28,
            lineHeight: 1.5,
            color: "#E0D2FB",
            maxWidth: 820,
          }}
        >
          {SITE_DESCRIPTION}
        </div>
      </div>
    ),
    size
  );
}
