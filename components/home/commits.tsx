import Link from "next/link";
import { site } from "@/data/site";
import { getContributions } from "@/lib/github";
import { PixelArt } from "./pixel-art";
import { STANDING } from "./runner-sprites";
import { Year } from "./year";

const day = (date: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", timeZone: "UTC" }).format(
    new Date(`${date}T00:00:00Z`),
  );

/** The last screen of the home page. */
export async function Commits() {
  const year = await getContributions(site.handle);
  const facts = [
    { label: "contributions", value: year.total.toLocaleString("en-IN") },
    { label: "days with code", value: year.activeDays },
    { label: "days in a row, at best", value: year.longestStreak },
    { label: `on ${day(year.best.date)}, the busiest day`, value: year.best.count },
  ];

  return (
    <section className="finale commits" id="github" aria-labelledby="github-title">
      <h2 id="github-title">My year on GitHub</h2>
      <dl>
        {facts.map((f) => (
          <div key={f.label}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>
      <Year days={year.days} total={year.total}>
        <PixelArt rows={STANDING} outline />
      </Year>
      <p className="links">
        <a href={site.links.github} target="_blank" rel="noreferrer">
          github.com/{site.handle}
        </a>
        <Link href="/about">More about me</Link>
      </p>
    </section>
  );
}
