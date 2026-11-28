import type { Metadata } from "next";
import { BatMark } from "@/components/bat-mark";
import { ContribGraph } from "@/components/about/contrib-graph";
import { Letter } from "@/components/about/letter";
import { SectionLabel } from "@/components/section-label";
import { achievements, bio, offDuty, stack, timeline } from "@/data/about";
import { site } from "@/data/site";
import { getContributions } from "@/lib/github";
import { SignalButton } from "@/components/signal-button";

export const metadata: Metadata = {
  title: "About",
  description: "Software engineer in Bengaluru, working on distributed systems and microservices in Go.",
};

const dot = {
  now: "bg-accent shadow-[0_0_0_4px_rgb(var(--accent)/0.15),0_0_14px_rgb(var(--accent))]",
  work: "bg-chalk",
  education: "border border-ash bg-page",
} as const;

export default async function AboutPage() {
  const gh = await getContributions(site.handle);

  const dossier = [
    { k: "name", v: site.fullName },
    { k: "alias", v: `@${site.handle}` },
    { k: "currently", v: "Project Engineer · Wipro (Cisco)" },
    { k: "base", v: site.location },
    { k: "focus", v: "distributed systems · microservices" },
    { k: "weapons", v: "Go, Python, Java, PostgreSQL" },
    { k: "trained at", v: "DYPIU · B.Tech CS '25" },
  ];

  const contact = [
    { label: "email", href: site.links.email },
    { label: "linkedin", href: site.links.linkedin },
    { label: "github", href: site.links.github },
    { label: "x", href: site.links.x },
    { label: "leetcode", href: site.links.leetcode },
    { label: "medium", href: site.links.medium },
  ];

  return (
    <div className="pb-20 pt-20 sm:pt-28">
      {/* ── intro ── */}
      <div className="grid gap-12 lg:grid-cols-[1fr_20rem] lg:gap-16">
        <header>
          <p className="rise font-mono text-[0.75rem] text-accent">origin story</p>
          <h1
            className="rise mt-3 text-3xl font-semibold tracking-[-0.03em] text-chalk sm:text-5xl"
            style={{ "--i": 1 } as React.CSSProperties}
          >
            About<span className="text-accent">.</span>
          </h1>
          <div className="rise mt-6 space-y-4 leading-relaxed text-soft" style={{ "--i": 2 } as React.CSSProperties}>
            {bio.map((p, i) => (
              <p key={i} className={i === 0 ? "text-[1.08rem] text-chalk/90" : "text-ash"}>
                {p}
              </p>
            ))}
          </div>
          <div className="rise mt-7 flex flex-wrap gap-3" style={{ "--i": 3 } as React.CSSProperties}>
            <a
              href={site.links.resume}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-chalk px-4 py-2 text-sm font-medium text-page transition-all hover:bg-accent hover:shadow-[0_0_28px_-6px_rgb(var(--accent))]"
            >
              Résumé ↗
            </a>
            <SignalButton className="rounded-full border border-hair-strong px-4 py-2 text-sm text-soft transition-colors hover:border-chalk/40 hover:text-chalk">
              Say hello
            </SignalButton>
          </div>
        </header>

        {/* dossier card */}
        <aside className="rise self-start" style={{ "--i": 3 } as React.CSSProperties}>
          <div className="relative overflow-hidden rounded-2xl border border-hair bg-raised/50 p-5">
            <BatMark className="pointer-events-none absolute -right-10 -top-6 w-48 text-accent opacity-[0.05]" />
            <div className="flex items-center justify-between font-mono text-[0.65rem] uppercase tracking-wider text-smoke">
              <span>case file</span>
              <span className="text-accent">no. 07</span>
            </div>
            <dl className="mt-4 space-y-2.5 text-[0.85rem]">
              {dossier.map((row) => (
                <div key={row.k} className="flex gap-3 border-b border-hair pb-2.5 last:border-0 last:pb-0">
                  <dt className="w-[4.5rem] shrink-0 font-mono text-[0.68rem] leading-5 text-smoke">{row.k}</dt>
                  <dd className="leading-5 text-soft">{row.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>

      <div className="relative mt-16 border-t border-hair">
        <span className="cross left-0 top-0 max-sm:hidden" />
        <span className="cross left-full top-0 max-sm:hidden" />
      </div>

      {/* ── 01 timeline ── */}
      <section aria-label="Experience" className="mt-12">
        <SectionLabel index="01" label="the timeline" />
        <ol className="relative">
          {timeline.map((t, i) => (
            <li key={i} className="grid gap-x-8 pb-10 last:pb-0 sm:grid-cols-[9rem_1fr]">
              <p className="pb-2 font-mono text-[0.72rem] leading-6 text-smoke sm:pb-0 sm:text-right">{t.when}</p>
              <div className="relative border-l border-hair pl-6">
                <span className={`absolute -left-[4.5px] top-[7px] h-2 w-2 rounded-full ${dot[t.kind]}`} />
                <h3 className="leading-6 text-chalk">
                  <span className="font-medium">{t.title}</span>
                  <span className="text-ash"> · {t.org}</span>
                </h3>
                {t.where ? <p className="mt-0.5 font-mono text-[0.68rem] text-smoke">{t.where}</p> : null}
                {t.text ? <p className="mt-2 text-[0.92rem] leading-relaxed text-ash">{t.text}</p> : null}
                {t.points ? (
                  <ul className="mt-3 space-y-1.5 text-[0.9rem] leading-relaxed text-soft">
                    {t.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <span className="mt-[0.7rem] h-px w-2.5 shrink-0 bg-accent" />
                        {p}
                      </li>
                    ))}
                  </ul>
                ) : null}
                {t.tags ? (
                  <ul className="mt-3 flex flex-wrap gap-1.5 font-mono text-[0.65rem] text-smoke">
                    {t.tags.map((s) => (
                      <li key={s} className="rounded-full border border-hair px-2 py-0.5">
                        {s}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* ── 02 stack ── */}
      <section aria-label="Stack" className="mt-16">
        <SectionLabel index="02" label="the arsenal" />
        <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
          {stack.map((g) => (
            <div key={g.group} className="flex flex-col gap-1.5 sm:flex-row sm:gap-4">
              <dt className="w-28 shrink-0 font-mono text-[0.72rem] leading-6 text-smoke">{g.group}</dt>
              <dd className="text-[0.92rem] leading-6 text-soft">{g.items.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ── 03 achievements ── */}
      <section aria-label="Achievements" className="mt-16">
        <SectionLabel index="03" label="the record" />
        <ul className="grid gap-3 sm:grid-cols-2">
          {achievements.map((a) => {
            const body = (
              <>
                <span className="font-mono text-lg font-semibold tracking-tight text-accent">{a.k}</span>
                <span className="mt-1.5 block text-[0.9rem] leading-relaxed text-soft">{a.v}</span>
              </>
            );
            return (
              <li key={a.k}>
                {a.href ? (
                  <a
                    href={a.href}
                    target="_blank"
                    rel="noreferrer"
                    className="block h-full rounded-xl border border-hair p-4 transition-colors hover:border-hair-strong hover:bg-white/[0.02]"
                  >
                    {body}
                  </a>
                ) : (
                  <div className="h-full rounded-xl border border-hair p-4">{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {/* ── 04 activity ── */}
      {gh ? (
        <section aria-label="GitHub activity" className="mt-16">
          <SectionLabel index="04" label="activity" href={site.links.github} linkLabel={`@${site.handle}`} />
          <div className="mb-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-hair bg-hair sm:grid-cols-4">
            {[
              { k: "contributions", v: gh.total, sub: "last 12 months" },
              { k: "longest streak", v: gh.longestStreak, sub: "days" },
              { k: "active days", v: gh.activeDays, sub: `of ${gh.days.length}` },
              { k: "best day", v: gh.best.count, sub: gh.best.date.replaceAll("-", ".") },
            ].map((s) => (
              <div key={s.k} className="bg-page px-4 py-3.5">
                <p className="font-mono text-[0.65rem] text-smoke">{s.k}</p>
                <p className="mt-1 text-xl font-semibold tabular-nums tracking-tight text-chalk">{s.v}</p>
                <p className="font-mono text-[0.62rem] text-smoke">{s.sub}</p>
              </div>
            ))}
          </div>
          <ContribGraph days={gh.days} />
        </section>
      ) : null}

      {/* ── 04 off duty ── */}
      <section aria-label="Off duty" className="mt-16">
        <SectionLabel index={gh ? "05" : "04"} label="when the cowl comes off" />
        <dl className="-mx-3">
          {offDuty.map((f) => (
            <div key={f.k} className="flex gap-4 rounded-lg px-3 py-2.5 transition-colors hover:bg-white/[0.025]">
              <dt className="w-16 shrink-0 font-mono text-[0.72rem] leading-6 text-smoke">{f.k}</dt>
              <dd className="leading-6 text-soft">{f.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* ── a letter, never sent ── */}
      <section aria-label="A letter" className="mt-16">
        <SectionLabel index={gh ? "06" : "05"} label="a letter, never sent" />
        <div className="py-4">
          <Letter />
        </div>
      </section>

      {/* ── signal / contact ── */}
      <section
        aria-label="Contact"
        className="relative mt-16 overflow-hidden rounded-2xl border border-hair bg-raised/40 px-6 py-10 text-center sm:px-10"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(60% 80% at 50% 0%, rgb(var(--accent) / 0.10), transparent 70%)" }}
        />
        <BatMark className="relative mx-auto h-6 w-12 text-accent drop-shadow-[0_0_12px_rgb(var(--accent)/0.6)]" />
        <h2 className="relative mt-4 text-2xl font-semibold tracking-[-0.02em] text-chalk">Need something built?</h2>
        <p className="relative mx-auto mt-2 max-w-md text-ash">
          Backend, infra, or a system that keeps falling over at night. Light the signal and I&apos;ll show up.
        </p>
        <SignalButton className="relative mt-6 inline-block rounded-full bg-chalk px-5 py-2.5 text-sm font-medium text-page transition-all hover:bg-accent hover:shadow-[0_0_32px_-4px_rgb(var(--accent))]">
          Light the signal
        </SignalButton>
        <ul className="relative mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 font-mono text-[0.72rem] text-smoke">
          {contact.map((c) => (
            <li key={c.label}>
              {c.label === "email" ? (
                <SignalButton className="transition-colors hover:text-accent">email</SignalButton>
              ) : (
              <a
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="transition-colors hover:text-accent"
              >
                {c.label}
              </a>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
