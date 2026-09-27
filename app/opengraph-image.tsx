import { ImageResponse } from "next/og";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_NAME_FULL,
  SITE_TITLE,
} from "@/lib/site";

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
          backgroundColor: "#520047",
          backgroundImage:
            "linear-gradient(135deg, #330029 0%, #520047 35%, #6B005C 65%, #870074 100%)",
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
            border: "2px solid #A80090",
            color: "#F3B9D8",
            fontSize: 52,
            lineHeight: 1,
          }}
        >
          &#10084;&#65039;
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 72,
            lineHeight: 1.1,
            color: "#FDF3F7",
            fontWeight: 600,
            letterSpacing: "-0.02em",
          }}
        >
          {SITE_TITLE}
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 46,
            lineHeight: 1.2,
            color: "#F3B9D8",
            fontStyle: "italic",
          }}
        >
          {SITE_NAME_FULL}
        </div>

        <div style={{ display: "flex", width: 160, height: 2, backgroundColor: "#A80090" }} />

        <div
          style={{
            display: "flex",
            fontSize: 28,
            lineHeight: 1.5,
            color: "#F9D4EC",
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
