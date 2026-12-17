import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

// The same pixel face as app/icon.svg, one path per tone on a 16×16 grid.
const FACE = [
  ["#c8c8c3", "M0 0h16v16H0z"],
  ["#1a1a1c", "M5 1h6v1h-6zM3 2h2v1h-2zM6 2h2v1h-2zM9 2h3v1h-3zM2 3h4v1h-4zM7 3h5v1h-5zM13 3h1v1h-1zM2 4h1v1h-1zM4 4h10v1h-10zM2 5h4v1h-4zM11 5h3v1h-3zM2 6h3v1h-3zM2 7h2v1h-2zM5 7h9v1h-9zM2 8h1v1h-1zM5 8h1v1h-1zM8 8h1v1h-1zM11 8h1v1h-1zM2 9h1v1h-1zM5 9h1v1h-1zM8 9h1v1h-1zM11 9h1v1h-1zM3 11h1v1h-1zM6 11h5v1h-5zM3 12h2v1h-2zM12 12h1v1h-1zM3 13h10v1h-10zM4 14h7v1h-7z"],
  ["#46464a", "M5 2h1v1h-1zM8 2h1v1h-1zM6 3h1v1h-1zM12 3h1v1h-1zM3 4h1v1h-1zM7 8h1v1h-1zM10 8h1v1h-1z"],
  ["#aaaaa5", "M3 8h1v1h-1zM3 9h1v1h-1zM10 10h1v1h-1zM6 12h5v1h-5z"],
  ["#ededea", "M6 5h5v1h-5zM5 6h8v1h-8zM4 7h1v1h-1zM4 8h1v1h-1zM6 8h1v1h-1zM9 8h1v1h-1zM12 8h1v1h-1zM4 9h1v1h-1zM6 9h2v1h-2zM9 9h2v1h-2zM12 9h1v1h-1zM3 10h7v1h-7zM11 10h2v1h-2zM4 11h2v1h-2zM11 11h2v1h-2zM5 12h1v1h-1zM11 12h1v1h-1z"],
];

// Shared social-card renderer: the dark sheet, its ruled grid, the pixel face and a big title.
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
          backgroundColor: "#101011",
          backgroundImage:
            "linear-gradient(to right, #262628 1px, transparent 1px), linear-gradient(to bottom, #262628 1px, transparent 1px)",
          backgroundSize: "90px 90px",
          color: "#EDEDEA",
          position: "relative",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg viewBox="0 0 16 16" width="80" height="80">
            {FACE.map(([fill, d]) => (
              <path key={fill} fill={fill} d={d} />
            ))}
          </svg>
          <span style={{ fontSize: 26, color: "#9E9E9A", letterSpacing: 1 }}>{eyebrow}</span>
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
        </div>
      </div>
    ),
    ogSize,
  );
}
