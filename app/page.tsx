import Link from "next/link";
import { BatSignal } from "@/components/bat-signal";
import { LiveClock } from "@/components/live-clock";
import { SectionLabel } from "@/components/section-label";
import { projects, site } from "@/data/site";
import { fmtDate, getAllPosts } from "@/lib/posts";
import { SignalButton } from "@/components/signal-button";
import { UtilityBelt } from "@/components/utility-belt";
import { RoleFlip } from "@/components/role-flip";

export default async function Home() {
  const posts = await getAllPosts();
  return (
    <>
      {/* ── hero ── */}
      <BatSignal>
        <section className="pb-14 pt-20 sm:pb-20 sm:pt-28">
          <p className="rise font-mono text-[0.75rem] text-accent" style={{ "--i": 0 } as React.CSSProperties}>
            {site.eyebrow}
          </p>

          <h1
            className="rise mt-4 text-4xl font-semibold tracking-[-0.035em] text-chalk sm:text-6xl"
            style={{ "--i": 1 } as React.CSSProperties}
          >
            {site.name}
            <span className="text-accent">.</span>
          </h1>
          <p className="rise mt-2 text-lg text-ash sm:text-xl" style={{ "--i": 2 } as React.CSSProperties}>
            <RoleFlip words={site.roles} />
          </p>

          <p
            className="rise mt-6 max-w-[38rem] text-[1.05rem] leading-relaxed text-soft"
            style={{ "--i": 3 } as React.CSSProperties}
          >
            {site.pitch}
          </p>

          <ul className="rise mt-7 space-y-2.5" style={{ "--i": 4 } as React.CSSProperties}>
            {site.proof.map((p) => (
              <li key={p.label} className="flex gap-3 text-[0.95rem]">
                <span className="w-16 shrink-0 pt-px font-mono text-[0.75rem] leading-6 text-smoke">{p.label}</span>
                <a href={p.href} target="_blank" rel="noreferrer" className="leading-6 text-soft decoration-accent/50 underline-offset-4 hover:text-chalk hover:underline">
                  {p.text}
                </a>
              </li>
            ))}
          </ul>

          <div className="rise mt-9 flex flex-wrap items-center gap-3" style={{ "--i": 5 } as React.CSSProperties}>
            <Link
              href="/projects"
              className="rounded-full bg-chalk px-4 py-2 text-sm font-medium text-page transition-all hover:bg-accent hover:shadow-[0_0_28px_-6px_rgb(var(--accent))]"
            >
              See my work
            </Link>
            <a
              href={site.links.resume}
              className="rounded-full border border-hair-strong px-4 py-2 text-sm text-soft transition-colors hover:border-chalk/40 hover:text-chalk"
            >
              Résumé
            </a>
            <SignalButton className="px-2 py-2 text-sm text-ash transition-colors hover:text-chalk">Email →</SignalButton>
          </div>

          <div
            className="rise mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[0.75rem] text-smoke"
            style={{ "--i": 6 } as React.CSSProperties}
          >
            <span>
              based in <span className="text-soft">{site.location}</span>
            </span>
            <LiveClock timezone={site.timezone} />
            <Link href="/projects" className="transition-colors hover:text-accent">
              projects <span className="text-soft">{projects.length}</span>
            </Link>
            <Link href="/blog" className="transition-colors hover:text-accent">
              writing <span className="text-soft">{posts.length}</span>
            </Link>
          </div>
        </section>
      </BatSignal>

      {/* ── teasers: side by side on desktop to keep the page short ── */}
      <div className="relative grid gap-12 border-t border-hair py-12 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
        <span className="cross left-0 top-0 max-sm:hidden" />
        <span className="cross left-full top-0 max-sm:hidden" />

        <section aria-label="Selected work">
          <SectionLabel index="01" label="selected work" href="/projects" linkLabel="all projects" />
          <ul className="-mx-3">
            {projects.filter((p) => p.featured).slice(0, 3).map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/projects#${p.slug}`}
                  className="group block rounded-lg px-3 py-3.5 transition-colors hover:bg-white/[0.025]"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="rounded border border-hair-strong px-1.5 py-px font-mono text-[0.65rem] text-ash">
                      {p.lang}
                    </span>
                    <h3 className="font-medium text-chalk">{p.title}</h3>
                    <span className="font-mono text-[0.65rem] text-smoke">{p.kind}</span>
                    {p.status === "live" ? (
                      <span className="ml-auto flex items-center gap-1.5 font-mono text-[0.65rem] text-ash">
                        <span className="blink h-1.5 w-1.5 rounded-full bg-accent" /> live
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1.5 text-[0.9rem] leading-relaxed text-ash">{p.blurb}</p>
                  <p className="mt-1.5 font-mono text-[0.72rem] text-accent/85">↳ {p.metric}</p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-label="Latest writing">
          <SectionLabel index="02" label="latest writing" href="/blog" linkLabel="all posts" />
          <ul className="-mx-3">
            {posts.slice(0, 3).map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex items-baseline gap-4 rounded-lg px-3 py-3.5 transition-colors hover:bg-white/[0.025]"
                >
                  <span className="shrink-0 font-mono text-[0.72rem] tabular-nums text-smoke">{fmtDate(post.date).month}</span>
                  <span className="flex-1 text-[0.95rem] leading-snug text-soft transition-colors group-hover:text-chalk">
                    {post.title}
                  </span>
                  <span className="shrink-0 font-mono text-[0.7rem] text-smoke">{post.minutes} min</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* ── skills ── */}
      <div className="relative border-t border-hair pb-16 pt-12">
        <span className="cross left-0 top-0 max-sm:hidden" />
        <span className="cross left-full top-0 max-sm:hidden" />
        <UtilityBelt index="03" />
      </div>
    </>
  );
}
