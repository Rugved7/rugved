"use client";

import { useState } from "react";

export function ShareBar({ title, path }: { title: string; path: string }) {
  const [copied, setCopied] = useState(false);

  function url() {
    return `${window.location.origin}${path}`;
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(url());
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* ignore */
    }
  }

  function shareX() {
    const u = new URL("https://x.com/intent/post");
    u.searchParams.set("text", `${title}\n\n${url()}`);
    window.open(u.toString(), "_blank", "noopener,noreferrer");
  }

  const btn = "rounded-full border border-hair px-3 py-1 transition-colors hover:border-hair-strong hover:text-chalk";
  return (
    <div className="flex flex-wrap gap-2 font-mono text-[0.72rem] text-ash">
      <button type="button" onClick={shareX} className={btn}>
        share on x
      </button>
      <button type="button" onClick={copy} className={btn}>
        {copied ? <span className="text-accent">link copied ✓</span> : "copy link"}
      </button>
      <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className={btn}>
        back to top ↑
      </button>
    </div>
  );
}
