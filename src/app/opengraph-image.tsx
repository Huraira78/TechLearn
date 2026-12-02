import { ImageResponse } from "next/og";
import { SITE } from "@/lib/constants";

export const alt = `${SITE.name}: ${SITE.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// OG images render outside the CSS pipeline, so colours are inlined here to mirror the tokens.
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "linear-gradient(135deg, #4319c4 0%, #5b2be0 55%, #9d7bff 100%)",
        color: "#fff",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 44, fontWeight: 800 }}
      >
        <div
          style={{
            display: "flex",
            width: 72,
            height: 72,
            borderRadius: 18,
            background: "#c6f432",
            color: "#1a2300",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 48,
          }}
        >
          ⚡
        </div>
        {SITE.name}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ fontSize: 88, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>
          Student deals that drop tonight.
        </div>
        <div style={{ fontSize: 34, opacity: 0.9 }}>
          Tech · Study · Dorm · Food · Merch, up to 60% off
        </div>
      </div>
      <div
        style={{
          display: "flex",
          alignSelf: "flex-start",
          padding: "14px 28px",
          borderRadius: 999,
          background: "#c6f432",
          color: "#1a2300",
          fontSize: 32,
          fontWeight: 800,
        }}
      >
        Next drop: 8pm tonight
      </div>
    </div>,
    size,
  );
}
