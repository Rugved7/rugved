"use client";

import { useRef, useState, type ComponentProps } from "react";

/** A code block: file name (or language) and a copy button on top. Shiki has already coloured the rest. */
export function Pre({
  "data-title": title,
  ...rest
}: ComponentProps<"pre"> & { "data-language"?: string; "data-title"?: string }) {
  const code = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);
  const language = rest["data-language"];

  async function copy() {
    try {
      await navigator.clipboard.writeText(code.current?.textContent ?? "");
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked */
    }
  }

  return (
    <div className="code">
      <div className="code-bar">
        <span>{title ?? (language === "plaintext" ? "text" : language)}</span>
        <button type="button" onClick={copy} aria-label="Copy code">
          <span aria-live="polite">{copied ? "copied" : "copy"}</span>
        </button>
      </div>
      <pre ref={code} tabIndex={0} {...rest} />
    </div>
  );
}
