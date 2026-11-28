"use client";

import { useRef, type ReactNode } from "react";
import { BatMark } from "./bat-mark";

// Hero wrapper: an amber spotlight follows the cursor and reveals a bat in the "clouds".
export function BatSignal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--x", `${e.clientX - r.left}px`);
      el.style.setProperty("--y", `${e.clientY - r.top}px`);
    });
  }

  return (
    <div ref={ref} onPointerMove={onMove} className="signal relative">
      <div aria-hidden className="signal-glow pointer-events-none absolute inset-0 transition-[background] duration-300" />
      <div aria-hidden className="signal-bat pointer-events-none absolute inset-0 grid place-items-center">
        <BatMark className="w-[min(760px,120%)] text-accent opacity-[0.14]" />
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}
