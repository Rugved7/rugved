"use client";

import type { ReactNode } from "react";
import { EVENTS, trigger } from "@/lib/batcave";

// Any "contact me" button: lights the Bat-signal overlay (which offers copy / mail app / Gmail),
// instead of a raw mailto: that triggers an OS "choose an application" dialog on many systems.
export function SignalButton({ className, children, label }: { className?: string; children: ReactNode; label?: string }) {
  return (
    <button type="button" onClick={() => trigger(EVENTS.signal)} className={className} aria-label={label}>
      {children}
    </button>
  );
}
