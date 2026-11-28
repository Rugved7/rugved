import { cacheLife } from "next/cache";
import snapshot from "@/data/github-snapshot.json";

export type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };

export type Contributions = {
  days: Day[];
  total: number;
  longestStreak: number;
  currentStreak: number;
  best: Day;
  activeDays: number;
  live: boolean; // false when we fell back to the committed snapshot
};

function summarize(days: Day[], live: boolean): Contributions {
  let longest = 0;
  let run = 0;
  for (const d of days) {
    run = d.count > 0 ? run + 1 : 0;
    longest = Math.max(longest, run);
  }
  // current streak: count back from the latest day (a zero today doesn't break it yet)
  let current = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) current++;
    else if (i !== days.length - 1) break;
  }
  return {
    days,
    total: days.reduce((s, d) => s + d.count, 0),
    longestStreak: longest,
    currentStreak: current,
    best: days.reduce((a, b) => (b.count > a.count ? b : a)),
    activeDays: days.filter((d) => d.count > 0).length,
    live,
  };
}

async function fetchDays(user: string): Promise<Day[] | null> {
  const url = `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(user)}?y=last`;
  const get = () => fetch(url, { signal: AbortSignal.timeout(10_000) });
  try {
    const res = await get().catch(get); // one retry — the API is occasionally slow
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as { contributions?: Day[] };
    return data.contributions?.length ? data.contributions : null;
  } catch (err) {
    console.warn("[github] live contributions unavailable, using snapshot:", (err as Error).message);
    return null;
  }
}

/**
 * Last 12 months of GitHub contributions (cached for a day).
 * Falls back to data/github-snapshot.json if the public API is unreachable,
 * so the About page never loses its activity section. Refresh the snapshot with:
 *   curl -s 'https://github-contributions-api.jogruber.de/v4/Rugved7?y=last' -o data/github-snapshot.json
 */
export async function getContributions(user: string): Promise<Contributions> {
  "use cache";
  cacheLife("days");
  const live = await fetchDays(user);
  return summarize(live ?? (snapshot.contributions as Day[]), Boolean(live));
}
