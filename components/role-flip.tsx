"use client";

import { useEffect, useState } from "react";

// "Software Engineer" ⇄ "Backend Developer", flipping like a split-flap sign.
export function RoleFlip({ words, interval = 2800 }: { words: readonly string[]; interval?: number }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => clearInterval(id);
  }, [words.length, interval]);

  return (
    <span className="inline-grid [perspective:600px]" aria-live="polite">
      {/* invisible copies reserve the width of the longest word so nothing jumps */}
      {words.map((w) => (
        <span key={`sizer-${w}`} aria-hidden className="invisible col-start-1 row-start-1">
          {w}
        </span>
      ))}
      <span key={i} className="role-flip col-start-1 row-start-1 origin-[50%_60%]">
        {words[i]}
      </span>
    </span>
  );
}
