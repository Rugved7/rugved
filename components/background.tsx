import { BatMark } from "./bat-mark";

// Fixed layer behind everything: amber sheen, a huge faint bat, film grain.
export function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* sheen from the top, like light leaking from a signal */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(90vw 55vh at 50vw -16vh, rgb(var(--accent) / 0.06), transparent 65%), linear-gradient(180deg, rgb(255 255 255 / 0.015), transparent 40vh)",
        }}
      />
      {/* the bat in the sky */}
      <BatMark className="absolute left-1/2 top-[52%] w-[min(1200px,140vw)] -translate-x-1/2 -translate-y-1/2 text-white opacity-[0.055]" />
      {/* vignette */}
      <div
        className="absolute inset-0"
        style={{ background: "radial-gradient(120% 90% at 50% 40%, transparent 55%, rgb(0 0 0 / 0.55))" }}
      />
      {/* grain */}
      <div className="absolute inset-0 opacity-[0.045] mix-blend-overlay" style={{ backgroundImage: "var(--grain)" }} />
    </div>
  );
}
