"use client";

import { useEffect, useState } from "react";

function read(tz: string) {
  const now = new Date();
  const time = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: tz }).format(now);
  const hour = Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hourCycle: "h23", timeZone: tz }).format(now));
  return { time, night: hour >= 19 || hour < 6 };
}

export function LiveClock({ timezone }: { timezone: string }) {
  const [state, setState] = useState<{ time: string; night: boolean } | null>(null);

  useEffect(() => {
    const tick = () => setState(read(timezone));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, [timezone]);

  return (
    <span className="inline-flex items-center gap-2" suppressHydrationWarning>
      <span className={`h-1.5 w-1.5 rounded-full ${state?.night ? "bg-accent blink" : "bg-ash"}`} />
      <span className="tabular-nums text-soft">{state?.time ?? "--:--"}</span>
      <span>{state ? (state.night ? "night in gotham" : "day shift") : ""}</span>
    </span>
  );
}
