import { ImageResponse } from "next/og";
import { BAT_PATH } from "@/components/bat-mark";

export const ogSize = { width: 1200, height: 630 };

// Shared social-card renderer: near-black, amber sheen, giant faint bat, big title.
export function ogImage({ eyebrow, title, footer }: { eyebrow: string; title: string; footer: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(232,184,74,0.16), #0a0a0b 70%)",
          backgroundColor: "#0a0a0b",
          color: "#EDEDEA",
          position: "relative",
        }}
      >
        <svg
          viewBox="0 0 200 100"
          width="900"
          height="450"
          style={{ position: "absolute", right: -160, bottom: -90, opacity: 0.07 }}
        >
          <path d={BAT_PATH} fill="#E8B84A" />
        </svg>

        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg viewBox="0 0 200 100" width="64" height="32">
            <path d={BAT_PATH} fill="#E8B84A" />
          </svg>
          <span style={{ fontSize: 26, color: "#E8B84A", letterSpacing: 1 }}>{eyebrow}</span>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: title.length > 48 ? 60 : 76,
            fontWeight: 700,
            lineHeight: 1.08,
            letterSpacing: -2,
            maxWidth: 980,
          }}
        >
          {title}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#9E9E9A" }}>
          <span>{footer}</span>
          <span style={{ color: "#E8B84A" }}>●</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
