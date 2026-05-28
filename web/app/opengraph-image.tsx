import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";

export const alt = "Toronto.Hair: Dr. Robert Jones | Toronto Hair Transplant";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const heroBytes = readFileSync(join(process.cwd(), "public", "hero", "hero-main.jpg"));
  const heroSrc = `data:image/jpeg;base64,${heroBytes.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative" }}>
        {/* Hero photo */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={heroSrc}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 35%",
          }}
        />

        {/* Gradient overlay — heavier on the left so text is legible */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, rgba(10,9,7,0.88) 0%, rgba(10,9,7,0.65) 50%, rgba(10,9,7,0.25) 100%)",
            display: "flex",
          }}
        />

        {/* Text panel */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "56px 72px",
            width: "62%",
          }}
        >
          {/* Overline */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
              fontSize: "17px",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "#D4B069",
              fontFamily: "monospace",
              marginBottom: "30px",
            }}
          >
            <div style={{ width: "36px", height: "1px", background: "#D4B069" }} />
            <span>Toronto.Hair · Oakville, Ontario</span>
          </div>

          {/* Main headline */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: "94px",
              lineHeight: 0.98,
              fontWeight: 600,
              color: "#F3EEE5",
              letterSpacing: "-0.01em",
              textTransform: "uppercase",
              fontFamily: "Georgia, serif",
            }}
          >
            <span>The Hair</span>
          </div>

          {/* Italic gold line */}
          <div
            style={{
              fontSize: "72px",
              lineHeight: 1.15,
              fontStyle: "italic",
              color: "#D4B069",
              fontFamily: "Georgia, serif",
              marginBottom: "34px",
            }}
          >
            you should have had.
          </div>

          {/* Sub-copy */}
          <div
            style={{
              display: "flex",
              fontSize: "22px",
              color: "#C8BFA8",
              lineHeight: 1.55,
              maxWidth: "500px",
            }}
          >
            Surgeon-led FUE &amp; FUT in Oakville. Dr. Robert Jones, ABHRS Diplomate, ISHRS Fellow. 6,000+ procedures.
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
