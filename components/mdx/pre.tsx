"use client";

import { useRef, useState, type ComponentProps } from "react";

// Code block chrome: language label + copy button. Highlighting comes from rehype-pretty-code (Shiki).
export function Pre(props: ComponentProps<"pre"> & { "data-language"?: string; "data-title"?: string }) {
  const ref = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);
  const { "data-title": title, ...rest } = props;
  const lang = props["data-language"];
  const label = lang && lang !== "plaintext" ? lang : "text";

  async function copy() {
    const text = ref.current?.innerText ?? "";
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked — ignore */
    }
  }

  return (
    <div className="code-block group relative my-7 overflow-hidden rounded-xl border border-hair bg-well">
      <div className="flex items-center justify-between border-b border-hair px-4 py-2 font-mono text-[0.7rem] text-smoke">
        <span className="flex items-center gap-2">
          {title ? <span className="text-ash">{title}</span> : null}
          {title ? <span className="text-smoke/60">·</span> : null}
          <span>{label}</span>
        </span>
        <button
          type="button"
          onClick={copy}
          className="rounded px-1.5 py-0.5 transition-colors hover:text-chalk"
          aria-label="Copy code"
        >
          {copied ? <span className="text-accent">copied ✓</span> : "copy"}
        </button>
      </div>
      <pre ref={ref} {...rest} />
    </div>
  );
}
