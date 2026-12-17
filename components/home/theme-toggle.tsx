"use client";

import { useEffect } from "react";

const root = () => document.documentElement;

/** Colours the browser's own bar to match. */
function paintBar() {
  const color = root().dataset.theme === "light" ? "#f5f5f3" : "#101011";
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", color);
}

/** Day and night. Both icons are always rendered and CSS shows the right one, so nothing depends on the server's guess. */
export function ThemeToggle({ children }: { children: React.ReactNode }) {
  useEffect(paintBar, []);

  function toggle() {
    const next = root().dataset.theme === "light" ? "dark" : "light";
    root().dataset.turning = ""; // only animate when asked to, never on load
    root().dataset.theme = next;
    setTimeout(() => delete root().dataset.turning, 450);
    paintBar();
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  return (
    <button type="button" className="nav-theme" onClick={toggle} aria-label="Switch between dark and light">
      {children}
    </button>
  );
}
