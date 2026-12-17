"use client";

import { useState } from "react";

export function ShareBar({ title, path }: { title: string; path: string }) {
  const [copied, setCopied] = useState(false);
  const url = () => `${window.location.origin}${path}`;

  async function copy() {
    try {
      await navigator.clipboard.writeText(url());
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* the browser said no; the address bar still works */
    }
  }

  function share() {
    const post = new URL("https://x.com/intent/post");
    post.searchParams.set("text", `${title}\n\n${url()}`);
    window.open(post.toString(), "_blank", "noopener,noreferrer");
  }

  return (
    <div className="tags share">
      <button type="button" onClick={copy}>
        <span aria-live="polite">{copied ? "copied" : "copy link"}</span>
      </button>
      <button type="button" onClick={share}>
        share on X
      </button>
    </div>
  );
}
