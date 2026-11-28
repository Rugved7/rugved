"use client";

import { useMemo, useState } from "react";
import type { Project } from "@/data/site";
import { BatMark } from "../bat-mark";
import { SectionLabel } from "../section-label";
import { InstallSnippet } from "./install-snippet";

const statusLabel = { live: "live", active: "in development", done: "shipped" } as const;

function Status({ status }: { status: Project["status"] }) {
  return (
    <span className="flex items-center gap-1.5 font-mono text-[0.65rem] text-ash">
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          status === "live" ? "blink bg-accent" : status === "active" ? "bg-accent/50" : "bg-smoke"
        }`}
      />
      {statusLabel[status]}
    </span>
  );
}

function Links({ links }: { links: Project["links"] }) {
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-[0.72rem]">
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noreferrer"
          className="group/link text-ash transition-colors hover:text-accent"
        >
          {l.label}{" "}
          <span className="inline-block transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5">↗</span>
        </a>
      ))}
    </div>
  );
}

function Featured({ p, index }: { p: Project; index: number }) {
  return (
    <article
      id={p.slug}
      className="group relative scroll-mt-24 overflow-hidden rounded-2xl border border-hair bg-raised/40 p-6 transition-colors duration-300 hover:border-hair-strong target:border-accent/50 sm:p-7"
    >
      {/* bat watermark that rises on hover */}
      <BatMark className="pointer-events-none absolute -bottom-6 -right-8 w-56 translate-y-3 text-accent opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-[0.06]" />

      <div className="flex flex-wrap items-center gap-2.5 font-mono text-[0.68rem]">
        <span className="text-accent">{String(index + 1).padStart(2, "0")}</span>
        <span className="rounded border border-hair-strong px-1.5 py-px text-ash">{p.lang}</span>
        <span className="text-smoke">
          {p.kind} · {p.year}
        </span>
        <span className="ml-auto">
          <Status status={p.status} />
        </span>
      </div>

      <div className="mt-5 grid gap-7 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
        <div className="flex min-w-0 flex-col">
          <h2 className="text-2xl font-semibold tracking-[-0.025em] text-chalk">
            {p.title}
            {p.aka ? <span className="ml-2 align-middle font-mono text-[0.68rem] font-normal tracking-normal text-smoke">/{p.aka}</span> : null}
          </h2>
          <p className="mt-3 leading-relaxed text-ash">{p.blurb}</p>
          <p className="mt-4 font-mono text-[0.75rem] text-accent/90">↳ {p.metric}</p>
          <div className="mt-auto pt-6">
            <Links links={p.links} />
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-5">
          {p.highlights ? (
            <ul className="space-y-2.5 text-[0.9rem] leading-relaxed text-soft">
              {p.highlights.map((h) => (
                <li key={h} className="flex gap-3">
                  <span className="mt-[0.7rem] h-px w-2.5 shrink-0 bg-accent" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          ) : null}
          {p.install ? <InstallSnippet command={p.install} /> : null}
          <ul className="mt-auto flex flex-wrap gap-1.5 font-mono text-[0.65rem] text-smoke">
            {p.stack.map((s) => (
              <li key={s} className="rounded-full border border-hair px-2 py-0.5">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

function Row({ p }: { p: Project }) {
  return (
    <li
      id={p.slug}
      className="group scroll-mt-24 rounded-lg px-3 py-4 transition-colors hover:bg-white/[0.025] target:bg-accent/[0.05]"
    >
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="font-mono text-[0.7rem] tabular-nums text-smoke">{p.year}</span>
        <span className="rounded border border-hair-strong px-1.5 py-px font-mono text-[0.65rem] text-ash">{p.lang}</span>
        <h3 className="font-medium text-chalk">{p.title}</h3>
        <span className="font-mono text-[0.65rem] text-smoke">{p.kind}</span>
        <span className="ml-auto max-sm:hidden">
          <Links links={p.links} />
        </span>
      </div>
      <p className="mt-1.5 text-[0.9rem] leading-relaxed text-ash sm:pl-[2.6rem]">{p.blurb}</p>
      <p className="mt-1.5 font-mono text-[0.72rem] text-accent/80 sm:pl-[2.6rem]">↳ {p.metric}</p>
      <div className="mt-2 sm:hidden">
        <Links links={p.links} />
      </div>
    </li>
  );
}

export function ProjectsView({ projects }: { projects: Project[] }) {
  const [lang, setLang] = useState<string | null>(null);

  const langs = useMemo(() => {
    const counts = new Map<string, number>();
    projects.forEach((p) => counts.set(p.lang, (counts.get(p.lang) ?? 0) + 1));
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }, [projects]);

  const shown = lang ? projects.filter((p) => p.lang === lang) : projects;
  const featured = shown.filter((p) => p.featured);
  const rest = shown.filter((p) => !p.featured);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-1.5 font-mono text-[0.72rem]">
        <span className="mr-2 text-smoke">filter</span>
        {[["all", projects.length] as const, ...langs].map(([l, n]) => {
          const active = l === "all" ? !lang : lang === l;
          return (
            <button
              key={l}
              type="button"
              aria-pressed={active}
              onClick={() => setLang(l === "all" || lang === l ? null : l)}
              className={`rounded-full border px-2.5 py-1 transition-colors ${
                active ? "border-accent/60 bg-accent/10 text-chalk" : "border-hair text-ash hover:border-hair-strong hover:text-chalk"
              }`}
            >
              {l} <span className={active ? "text-accent" : "text-smoke"}>{n}</span>
            </button>
          );
        })}
      </div>

      {featured.length ? (
        <section aria-label="Featured projects" className="mt-10">
          <SectionLabel index="01" label="featured" />
          <div className="space-y-5">
            {featured.map((p, i) => (
              <Featured key={p.slug} p={p} index={i} />
            ))}
          </div>
        </section>
      ) : null}

      {rest.length ? (
        <section aria-label="More projects" className="mt-14">
          <SectionLabel index={featured.length ? "02" : "01"} label="more from the lab" />
          <ul className="-mx-3">
            {rest.map((p) => (
              <Row key={p.slug} p={p} />
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
