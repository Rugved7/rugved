"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/posts";

export function Toc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState<string | null>(items[0]?.id ?? null);

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => Boolean(e));
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-80px 0px -65% 0px" },
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [items]);

  if (!items.length) return null;
  let n = 0;

  return (
    <nav aria-label="On this page" className="font-mono text-[0.72rem]">
      <p className="mb-3 text-smoke">on this page</p>
      <ol className="space-y-1 border-l border-hair">
        {items.map((item) => {
          const on = active === item.id;
          if (item.depth === 2) n++;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`-ml-px flex gap-2 border-l py-1 leading-snug transition-colors ${
                  item.depth === 3 ? "pl-7" : "pl-3"
                } ${on ? "border-accent text-chalk" : "border-transparent text-smoke hover:text-soft"}`}
              >
                {item.depth === 2 ? <span className={on ? "text-accent" : ""}>{String(n).padStart(2, "0")}</span> : null}
                <span className="font-sans text-[0.8rem]">{item.text}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
