import { ImageResponse } from "next/og";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_NAME_FULL,
  SITE_TITLE,
} from "@/lib/site";

const CLOUD = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "szlkemsa";

/**
 * The birthday card that opens the page, re-encoded as JPEG at a fixed 4:5 box
 * so the card is delivered intact (never cropped) and small enough to fetch
 * inside the image generation time limit.
 */
const CARD_IMAGE = `https://res.cloudinary.com/${CLOUD}/image/upload/w_840,h_1050,c_fill,q_85,f_jpg/birthday-card`;

export const alt = `${SITE_NAME} — ${SITE_DESCRIPTION}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Open Graph card, rendered on demand by Next.js.
 *
 * Generated rather than shipped as a binary so the card always matches the
 * site copy. The right-hand panel is the birthday card from the top of the
 * page, so a pasted link previews the same image the visitor lands on.
 */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          alignItems: "stretch",
          backgroundColor: "#520047",
          backgroundImage:
            "linear-gradient(135deg, #330029 0%, #520047 38%, #6B005C 68%, #870074 100%)",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 22,
            paddingLeft: 72,
            paddingRight: 48,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 96,
              height: 96,
              borderRadius: 999,
              border: "2px solid #A80090",
              color: "#F3B9D8",
              fontSize: 46,
              lineHeight: 1,
            }}
          >
            &#10084;&#65039;
          </div>

          <div
            style={{
              display: "flex",
              fontSize: 74,
              lineHeight: 1.08,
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
              fontSize: 44,
              lineHeight: 1.2,
              color: "#F3B9D8",
              fontStyle: "italic",
            }}
          >
            {SITE_NAME_FULL}
          </div>

          <div
            style={{
              display: "flex",
              width: 150,
              height: 2,
              backgroundColor: "#A80090",
            }}
          />

          <div
            style={{
              display: "flex",
              fontSize: 27,
              lineHeight: 1.5,
              color: "#F9D4EC",
              maxWidth: 560,
            }}
          >
            {SITE_DESCRIPTION}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            paddingRight: 64,
          }}
        >
          {/* Satori renders this image directly — `next/image` cannot be used
              inside `ImageResponse`, and the platform supplies the alt text. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={CARD_IMAGE}
            alt={SITE_NAME}
            width={440}
            height={550}
            style={{
              borderRadius: 26,
              boxShadow: "0 26px 60px rgba(0, 0, 0, 0.45)",
              border: "3px solid rgba(255, 255, 255, 0.22)",
            }}
          />
        </div>
      </div>
    ),
    size
  );
}
