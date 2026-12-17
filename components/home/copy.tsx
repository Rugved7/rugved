"use client";

import { useState } from "react";
import { site } from "@/data/site";

const address = site.links.email.replace("mailto:", "");

/** A button that copies `text`. If the browser refuses, `fallback` is opened instead. */
export function Copy({
  text,
  fallback,
  className,
  children,
}: {
  text: string;
  fallback?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      if (fallback) window.location.href = fallback;
    }
  }

  return (
    <button type="button" onClick={copy} title={`Copy ${text}`} className={className}>
      <span aria-live="polite">{copied ? "copied" : children}</span>
    </button>
  );
}

/** Copies the address rather than opening a mail app, which many people don't have set up. */
export function CopyEmail({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <Copy text={address} fallback={site.links.email} className={className}>
      {children}
    </Copy>
  );
}
