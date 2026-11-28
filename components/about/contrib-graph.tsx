"use client";

import { useMemo, useState } from "react";
import type { Day } from "@/lib/github";

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const WEEKDAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
const LEVEL = ["bg-white/[0.045]", "bg-accent/25", "bg-accent/45", "bg-accent/70", "bg-accent"];

function parse(date: string) {
  const d = new Date(`${date}T00:00:00Z`);
  return { wd: d.getUTCDay(), m: d.getUTCMonth(), day: d.getUTCDate() };
}

export function ContribGraph({ days }: { days: Day[] }) {
  const [hover, setHover] = useState<Day | null>(null);

  const { weeks, labels } = useMemo(() => {
    const weeks: (Day | null)[][] = [];
    let week: (Day | null)[] = Array(parse(days[0].date).wd).fill(null);
    for (const d of days) {
      week.push(d);
      if (week.length === 7) {
        weeks.push(week);
        week = [];
      }
    }
    if (week.length) weeks.push([...week, ...Array(7 - week.length).fill(null)]);

    const labels: { i: number; m: string }[] = [];
    let last = -1;
    weeks.forEach((w, i) => {
      const first = w.find(Boolean);
      if (!first) return;
      const { m } = parse(first.date);
      if (m !== last) {
        if (i < weeks.length - 2) labels.push({ i, m: MONTHS[m] });
        last = m;
      }
    });
    return { weeks, labels };
  }, [days]);

  const info = hover
    ? (() => {
        const { wd, m, day } = parse(hover.date);
        const n = hover.count;
        return `${n === 0 ? "no" : n} contribution${n === 1 ? "" : "s"} on ${WEEKDAYS[wd]}, ${MONTHS[m]} ${day}`;
      })()
    : null;

  return (
    <div>
      <div className="overflow-x-auto pb-2 max-lg:[direction:rtl]">
        <div className="inline-block [direction:ltr]" onMouseLeave={() => setHover(null)}>
          {/* month labels */}
          <div className="relative mb-2 h-3 font-mono text-[0.62rem] text-smoke">
            {labels.map((l) => (
              <span key={`${l.i}-${l.m}`} className="absolute" style={{ left: `calc(1.75rem + ${l.i} * 13px)` }}>
                {l.m}
              </span>
            ))}
          </div>
          <div className="flex gap-[3px]">
            <div className="mr-1 grid w-6 grid-rows-7 gap-[3px] font-mono text-[0.58rem] leading-[10px] text-smoke">
              {WEEKDAYS.map((d, i) => (
                <span key={d}>{i % 2 ? d.slice(0, 1) : ""}</span>
              ))}
            </div>
            {weeks.map((w, wi) => (
              <div key={wi} className="grid grid-rows-7 gap-[3px]">
                {w.map((d, di) =>
                  d ? (
                    <span
                      key={d.date}
                      onMouseEnter={() => setHover(d)}
                      aria-label={`${d.count} contributions on ${d.date}`}
                      className={`h-[10px] w-[10px] rounded-[2px] transition-transform hover:scale-125 hover:ring-1 hover:ring-chalk/60 ${LEVEL[d.level]}`}
                    />
                  ) : (
                    <span key={`e${di}`} className="h-[10px] w-[10px]" />
                  ),
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 font-mono text-[0.68rem] text-smoke">
        <span className={info ? "text-accent" : ""}>{info ?? "hover a day to inspect the evidence"}</span>
        <span className="flex items-center gap-1.5">
          less
          {LEVEL.map((c) => (
            <span key={c} className={`h-[10px] w-[10px] rounded-[2px] ${c}`} />
          ))}
          more
        </span>
      </div>
    </div>
  );
}
