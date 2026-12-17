"use client";

import { useEffect, useState } from "react";
import type { TocItem } from "@/lib/posts";

export function Toc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState<string | null>(items[0]?.id ?? null);

  // the last heading that has passed under the navbar
  useEffect(() => {
    const locate = () => {
      const here = items.findLast((item) => {
        const top = document.getElementById(item.id)?.getBoundingClientRect().top;
        return top !== undefined && top < 140;
      });
      setActive((here ?? items[0])?.id ?? null);
    };
    locate();
    window.addEventListener("scroll", locate, { passive: true });
    return () => window.removeEventListener("scroll", locate);
  }, [items]);

  if (!items.length) return null;

  return (
    <nav aria-label="On this page" className="toc">
      <p>On this page</p>
      <ol>
        {items.map((item) => (
          <li key={item.id} data-depth={item.depth}>
            <a href={`#${item.id}`} aria-current={active === item.id ? "location" : undefined}>
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
