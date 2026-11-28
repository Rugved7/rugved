"use client";

import { useEffect, useState } from "react";
import { EVENTS } from "@/lib/batcave";
import { BAT_PATH } from "./bat-mark";

// "Light the signal": the page goes dark and the bat is projected onto the clouds.
export function SignalMode({ email }: { email: string }) {
  const [on, setOn] = useState(false);
  const [copied, setCopied] = useState(false);
  const address = email.replace(/^mailto:/, "");
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(address)}`;

  useEffect(() => {
    const open = () => {
      setCopied(false);
      setOn(true);
    };
    window.addEventListener(EVENTS.signal, open);
    return () => window.removeEventListener(EVENTS.signal, open);
  }, []);

  async function copy(e: React.MouseEvent) {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
    } catch {
      /* clipboard blocked — the address is visible and selectable anyway */
    }
  }

  useEffect(() => {
    if (!on) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOn(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [on]);

  if (!on) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="The Bat-signal"
      className="signal-overlay fixed inset-0 z-[90] cursor-pointer overflow-hidden bg-[#050506]/95"
      onClick={() => setOn(false)}
    >
      <svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <radialGradient id="sig-sky" cx="50%" cy="34%" r="60%">
            <stop offset="0%" stopColor="rgb(232 184 74 / 0.10)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
          <linearGradient id="sig-beam" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="rgb(255 226 150 / 0.30)" />
            <stop offset="100%" stopColor="rgb(232 184 74 / 0.04)" />
          </linearGradient>
          <radialGradient id="sig-disc" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fbe3a2" stopOpacity="0.95" />
            <stop offset="60%" stopColor="#e8b84a" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#e8b84a" stopOpacity="0" />
          </radialGradient>
          <filter id="sig-blur">
            <feGaussianBlur stdDeviation="6" />
          </filter>
          <filter id="sig-soft">
            <feGaussianBlur stdDeviation="1.4" />
          </filter>
        </defs>

        <rect width="1000" height="1000" fill="url(#sig-sky)" />
        <polygon className="signal-beam" points="485,1000 515,1000 690,400 310,400" fill="url(#sig-beam)" filter="url(#sig-blur)" />
        <g className="signal-disc">
          <ellipse cx="500" cy="330" rx="240" ry="145" fill="url(#sig-disc)" />
          <g transform="translate(332 254) scale(1.68)" filter="url(#sig-soft)">
            <path d={BAT_PATH} fill="#0a0a0b" fillOpacity="0.9" />
          </g>
        </g>
      </svg>

      <div className="signal-copy absolute inset-x-0 bottom-[12vh] px-6 text-center">
        <p className="font-mono text-[0.75rem] text-accent">signal lit</p>
        <p className="mt-2 text-2xl font-semibold tracking-[-0.02em] text-chalk sm:text-3xl">Gotham&apos;s listening.</p>
        <p className="mt-2 text-ash">Got a system that needs saving?</p>

        <div
          onClick={(e) => e.stopPropagation()}
          className="mx-auto mt-6 flex w-fit max-w-full cursor-auto items-center gap-1 rounded-full border border-accent/40 bg-black/50 p-1 pl-4 shadow-[0_0_40px_-10px_rgb(var(--accent))] backdrop-blur"
        >
          <span className="truncate font-mono text-[0.85rem] text-chalk select-all">{address}</span>
          <button
            type="button"
            onClick={copy}
            className="shrink-0 rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-page transition-transform hover:scale-[1.03]"
          >
            {copied ? "copied ✓" : "copy"}
          </button>
        </div>
        <div className="mt-4 flex justify-center gap-5 font-mono text-[0.72rem] text-ash">
          <a href={gmail} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} className="transition-colors hover:text-accent">
            compose in gmail ↗
          </a>
          <a href={email} onClick={(e) => e.stopPropagation()} className="transition-colors hover:text-accent">
            open mail app ↗
          </a>
        </div>
        <p className="mt-5 font-mono text-[0.68rem] text-smoke">click anywhere or press esc to go back to the shadows</p>
      </div>
    </div>
  );
}
