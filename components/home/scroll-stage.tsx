"use client";

import { useEffect, useRef } from "react";
import { snapBlocks } from "./snap-blocks";

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const span = (p: number, from: number, to: number) => clamp((p - from) / (to - from));
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

/**
 * Turns scroll position into CSS variables for the whole page:
 * the opening (split, open, rise, name, role), the move to the left (dock), and the drop before the last screen (fall).
 */
export function ScrollStage({ children }: { children: React.ReactNode }) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const $ = (selector: string) => el.querySelector<HTMLElement>(selector)!;
    const stage = $(".stage-front");
    const sheet = $(".sheet");
    const path = $(".path");
    const finale = $(".finale");
    const blocks = [...el.querySelectorAll<HTMLElement>(".block")];

    const snap = () => snapBlocks(el);
    snap();
    document.fonts.ready.then(snap);
    let width = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth !== width) snap();
      width = window.innerWidth;
      wake();
    };

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const shown: Record<string, number> = {};
    let frame = 0;

    // the prompt under my name follows you down the page
    const locate = () => {
      const here = blocks.findLast(
        (b) => b.dataset.path && b.getBoundingClientRect().top < window.innerHeight * 0.55,
      );
      const next = here?.dataset.path ?? "~";
      if (path.textContent !== next) path.textContent = next;
    };

    const goals = () => {
      const h = stage.offsetHeight;
      const top = (node: HTMLElement) => node.getBoundingClientRect().top - (window.innerHeight - h);
      const y = -top(el);
      const p = clamp(y / (h * 2)); // the opening takes two screens
      return {
        split: span(p, 0.02, 0.6),
        open: span(p, 0.22, 0.5),
        rise: span(p, 0.26, 0.68),
        name: span(p, 0.66, 0.82),
        role: span(p, 0.78, 0.9),
        dock: span(top(sheet) / h, 1, 0.5),
        fall: span(top(finale) / h, 1.2, 0.78), // gone before the last screen slides over
        run: y / h,
      };
    };
    // ease toward the scroll position so a notched mouse wheel doesn't make things jerk
    const tick = () => {
      locate();
      let moving = false;
      for (const [key, goal] of Object.entries(goals())) {
        const from = shown[key] ?? goal;
        const gap = goal - from;
        const next = Math.abs(gap) < 0.0005 ? goal : from + gap * 0.16;
        moving ||= next !== goal;
        shown[key] = next;
        const eased = key === "split" || key === "open" || key === "dock" ? ease(next) : next;
        el.style.setProperty(`--${key}`, eased.toFixed(4));
      }
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (!frame && !still) frame = requestAnimationFrame(tick);
    };

    wake();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div ref={track} className="track">
      {children}
    </div>
  );
}
