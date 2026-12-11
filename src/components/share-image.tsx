import { ImageResponse } from "next/og";

/**
 * Shared 1200x630 social card (Open Graph + Twitter), rendered at the edge
 * on request — no image assets to maintain.
 *
 * Satori constraints honoured here:
 * - every element with more than one child sets `display: flex`
 * - plain ASCII text only (the №/✓ glyphs need a webfont that may not load)
 */
export function ShareImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "70px 80px",
          backgroundColor: "#f4efe3",
          color: "#16130e",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignSelf: "flex-start",
            border: "4px solid #1d39c4",
            borderRadius: 12,
            padding: "10px 20px",
            color: "#1d39c4",
            fontSize: 26,
            fontWeight: 700,
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          Case file no.001 — Cairo, Egypt
        </div>
        <div
          style={{
            marginTop: 36,
            display: "flex",
            flexDirection: "row",
            fontSize: 118,
            fontWeight: 900,
            lineHeight: 0.95,
            letterSpacing: -2,
            textTransform: "uppercase",
          }}
        >
          <span style={{ display: "flex" }}>Ahmed</span>
          <span
            style={{
              display: "flex",
              marginLeft: 28,
              color: "transparent",
              WebkitTextStroke: "4px #16130e",
            }}
          >
            Mostafa
          </span>
        </div>
        <div
          style={{
            marginTop: 30,
            display: "flex",
            fontSize: 36,
            fontWeight: 700,
            backgroundColor: "#ffe45c",
            padding: "4px 14px",
            alignSelf: "flex-start",
          }}
        >
          Full-Stack Developer — React · Next.js · Node.js
        </div>
        <div style={{ marginTop: 26, display: "flex", fontSize: 30, opacity: 0.75 }}>
          3 deployed apps · Stripe · Socket.IO · MongoDB · PostgreSQL
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
