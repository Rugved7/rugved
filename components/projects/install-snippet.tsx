"use client";

import { useState } from "react";

export function InstallSnippet({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* ignore */
    }
  }

  return (
    <div className="flex items-center gap-3 rounded-lg border border-hair bg-well px-3 py-2 font-mono text-[0.72rem]">
      <span className="select-none text-accent">$</span>
      <code className="min-w-0 flex-1 truncate text-soft" title={command}>
        {command}
      </code>
      <button
        type="button"
        onClick={copy}
        className="shrink-0 text-smoke transition-colors hover:text-chalk"
        aria-label="Copy install command"
      >
        {copied ? <span className="text-accent">copied ✓</span> : "copy"}
      </button>
    </div>
  );
}
