"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { PostMeta } from "@/lib/posts";

function day(iso: string) {
  const [, m, d] = iso.split("-");
  return `${m}.${d}`;
}

export function BlogIndex({ posts }: { posts: PostMeta[] }) {
  const [q, setQ] = useState("");
  const [tag, setTag] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);

  // press "/" anywhere to search
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement;
      if (e.key === "/" && !/INPUT|TEXTAREA/.test(target.tagName) && !target.isContentEditable) {
        e.preventDefault();
        input.current?.focus();
      }
      if (e.key === "Escape" && document.activeElement === input.current) {
        setQ("");
        input.current?.blur();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const tags = useMemo(() => {
    const counts = new Map<string, number>();
    posts.forEach((p) => p.tags.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1)));
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [posts]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return posts.filter(
      (p) =>
        (!tag || p.tags.includes(tag)) &&
        (!needle || `${p.title} ${p.description} ${p.tags.join(" ")}`.toLowerCase().includes(needle)),
    );
  }, [posts, q, tag]);

  const byYear = useMemo(() => {
    const groups = new Map<string, PostMeta[]>();
    filtered.forEach((p) => {
      const y = p.date.slice(0, 4);
      groups.set(y, [...(groups.get(y) ?? []), p]);
    });
    return [...groups.entries()];
  }, [filtered]);

  return (
    <div>
      {/* controls */}
      <div className="flex flex-col gap-4">
        <label className="group relative block">
          <span className="sr-only">Search posts</span>
          <svg viewBox="0 0 16 16" className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-smoke" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
            <circle cx="7" cy="7" r="4.5" />
            <path d="m10.5 10.5 3 3" strokeLinecap="round" />
          </svg>
          <input
            ref={input}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="search the case files"
            className="w-full rounded-xl border border-hair bg-raised/60 py-2.5 pl-10 pr-12 text-[0.95rem] text-chalk outline-none transition-colors placeholder:text-smoke focus:border-accent/50"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 rounded border border-hair-strong px-1.5 font-mono text-[0.7rem] text-smoke">
            /
          </kbd>
        </label>

        <div className="flex flex-wrap gap-1.5 font-mono text-[0.72rem]">
          <TagChip active={!tag} onClick={() => setTag(null)} label="all" count={posts.length} />
          {tags.map(([t, n]) => (
            <TagChip key={t} active={tag === t} onClick={() => setTag(tag === t ? null : t)} label={t} count={n} />
          ))}
        </div>
      </div>

      {/* archive */}
      <div className="mt-10 space-y-10">
        {byYear.map(([year, list]) => (
          <section key={year} aria-label={year}>
            <div className="mb-2 flex items-center gap-3 font-mono text-[0.75rem]">
              <h2 className="text-chalk">{year}</h2>
              <span className="h-px flex-1 bg-hair" />
              <span className="text-smoke">
                {list.length} {list.length === 1 ? "post" : "posts"}
              </span>
            </div>
            <ul className="-mx-3">
              {list.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/blog/${p.slug}`}
                    className="group flex items-baseline gap-4 rounded-lg px-3 py-3 transition-colors hover:bg-white/[0.025]"
                  >
                    <span className="shrink-0 font-mono text-[0.72rem] tabular-nums text-smoke">{day(p.date)}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block leading-snug text-soft transition-colors group-hover:text-chalk">{p.title}</span>
                      {p.description ? (
                        <span className="mt-1 block truncate text-[0.85rem] text-smoke max-sm:hidden">{p.description}</span>
                      ) : null}
                    </span>
                    <span className="shrink-0 font-mono text-[0.7rem] text-smoke">{p.minutes} min</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}

        {filtered.length === 0 ? (
          <p className="py-10 text-center font-mono text-[0.8rem] text-smoke">
            no case files match. even the world&apos;s greatest detective has off days.
          </p>
        ) : (
          <p className="text-center font-mono text-[0.7rem] text-smoke">
            {filtered.length === posts.length ? `all ${posts.length} posts shown` : `${filtered.length} of ${posts.length} posts`}
          </p>
        )}
      </div>
    </div>
  );
}

function TagChip({ active, onClick, label, count }: { active: boolean; onClick: () => void; label: string; count: number }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-2.5 py-1 transition-colors ${
        active ? "border-accent/60 bg-accent/10 text-chalk" : "border-hair text-ash hover:border-hair-strong hover:text-chalk"
      }`}
    >
      {label} <span className={active ? "text-accent" : "text-smoke"}>{count}</span>
    </button>
  );
}
