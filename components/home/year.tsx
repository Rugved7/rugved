"use client";

import { useState } from "react";
import type { Day } from "@/lib/github";

const read = (date: string, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", { ...options, timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));

const weekday = (date: string) => new Date(`${date}T00:00:00Z`).getUTCDay();

/** Twelve months of GitHub, one square a day. The little figure walks to whichever week you point at. */
export function Year({ days, total, children }: { days: Day[]; total: number; children: React.ReactNode }) {
  const [picked, setPicked] = useState<number | null>(null);

  const offset = weekday(days[0].date); // the first week rarely starts on a Sunday
  const weekOf = (i: number) => Math.floor((i + offset) / 7);
  const lastWeek = weekOf(days.length - 1);

  const months = days
    .map((d, i) => ({ date: d.date, week: weekOf(i) }))
    .filter(({ date, week }) => date.endsWith("-01") && week < lastWeek - 1);

  const day = picked === null ? null : days[picked];
  const caption = day
    ? `${day.count || "No"} contribution${day.count === 1 ? "" : "s"} on ${read(day.date, { weekday: "long", day: "numeric", month: "long" })}`
    : "Pick a day";

  return (
    <div className="year">
      <div className="year-scroll">
        <div
          className="year-inner"
          style={
            {
              "--weeks": lastWeek + 1,
              "--week": picked === null ? lastWeek : weekOf(picked),
            } as React.CSSProperties
          }
        >
          <div className="walker" aria-hidden>
            {children}
          </div>
          <div
            className="days"
            role="img"
            aria-label={`${total} GitHub contributions in the last twelve months`}
            onPointerOver={(event) => {
              const i = (event.target as HTMLElement).dataset.i;
              if (i) setPicked(Number(i));
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse") setPicked(null);
            }}
          >
            {days.map((d, i) => (
              <i
                key={d.date}
                data-i={i}
                data-level={d.level}
                style={i === 0 ? { gridRowStart: offset + 1 } : undefined}
              />
            ))}
          </div>
          <div className="months" aria-hidden>
            {months.map((m) => (
              <span key={m.date} style={{ "--at": m.week } as React.CSSProperties}>
                {read(m.date, { month: "short" })}
              </span>
            ))}
          </div>
        </div>
      </div>
      <p className="year-caption">{caption}</p>
    </div>
  );
}
