"use client";

import { useEffect, useRef } from "react";

/** Grows every block to a whole number of grid squares, so its edges land on the ruled lines. */
export function snapBlocks(root: HTMLElement) {
  const sheet = root.querySelector<HTMLElement>(".sheet");
  if (!sheet) return;
  const cell = parseFloat(getComputedStyle(sheet).backgroundSize);
  if (!cell) return;
  const blocks = [...sheet.querySelectorAll<HTMLElement>(".block")];
  blocks.forEach((b) => (b.style.minHeight = ""));
  const heights = blocks.map((b) => b.offsetHeight);
  blocks.forEach((b, i) => (b.style.minHeight = `${Math.ceil((heights[i] - 1) / cell) * cell + 1}px`));
}

/** The same ruled sheet as the home page, for pages that just scroll. */
export function PlainSheet({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    let width = 0;
    const snap = () => snapBlocks(el);
    document.fonts.ready.then(snap);
    const sized = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width === width) return; // our own height changes don't count
      width = entry.contentRect.width;
      snap();
    });
    sized.observe(el);
    return () => sized.disconnect();
  }, []);

  return (
    <div ref={root} className="plain">
      {children}
    </div>
  );
}
