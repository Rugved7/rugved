"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { fmtDate } from "@/lib/dates";
import type { PostMeta } from "@/lib/posts";

export function BlogIndex({ posts }: { posts: PostMeta[] }) {
  const [query, setQuery] = useState("");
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
        setQuery("");
        input.current?.blur();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // a tag on a single post wouldn't filter much, so only shared ones get a button
  const tags = useMemo(() => {
    const counts = new Map<string, number>();
    posts.forEach((p) => p.tags.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1)));
    return [...counts]
      .filter(([, n]) => n > 1)
      .map(([t]) => t)
      .sort();
  }, [posts]);

  const needle = query.trim().toLowerCase();
  const shown = posts.filter(
    (p) =>
      (!tag || p.tags.includes(tag)) &&
      (!needle || `${p.title} ${p.description} ${p.tags.join(" ")}`.toLowerCase().includes(needle)),
  );

  return (
    <>
      <div className="grep">
        <label>
          <span aria-hidden>$ grep</span>
          <span className="sr-only">Search posts</span>
          <input
            ref={input}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="a topic or a word"
            autoComplete="off"
            spellCheck={false}
          />
          <span className="slash" aria-hidden>
            press /
          </span>
        </label>
        <div className="tags" role="group" aria-label="Filter by topic">
          <button type="button" aria-pressed={!tag} onClick={() => setTag(null)}>
            all
          </button>
          {tags.map((t) => (
            <button key={t} type="button" aria-pressed={tag === t} onClick={() => setTag(tag === t ? null : t)}>
              {t}
            </button>
          ))}
        </div>
      </div>

      <h2 className="sr-only">Posts</h2>
      <ul className="jobs posts">
        {shown.map((p) => (
          <li key={p.slug}>
            <p className="when">
              <time dateTime={p.date}>{fmtDate(p.date, "short")}</time>
            </p>
            <div>
              <h3>
                <Link href={`/blog/${p.slug}`}>{p.title}</Link>
              </h3>
              <p className="org">{p.description}</p>
              <p className="post-facts">{p.minutes} min read</p>
            </div>
          </li>
        ))}
      </ul>
      <p role="status" className={shown.length ? "sr-only" : "block-foot org"}>
        {shown.length ? `${shown.length} posts` : "No posts match. Try a shorter word."}
      </p>
    </>
  );
}
