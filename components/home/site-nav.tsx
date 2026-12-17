"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/data/site";
import { CopyEmail } from "./copy";
import { MOON, SUN } from "./icons";
import { PixelArt } from "./pixel-art";
import { ThemeToggle } from "./theme-toggle";

// these three live on the home page
const links = nav.flatMap((item) =>
  item.label === "projects"
    ? [
        { label: "products", href: "/#products" },
        { label: "projects", href: "/#projects" },
        { label: "work", href: "/#work" },
      ]
    : [item],
);

const SECTIONS = ["products", "projects", "work"];

/** The last home-page section you've scrolled into, or null above the first one. */
function useSection(onHome: boolean) {
  const [section, setSection] = useState<string | null>(null);

  useEffect(() => {
    if (!onHome) return;
    const locate = () => {
      const line = window.innerHeight * 0.45;
      const here = SECTIONS.findLast((id) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        return top !== undefined && top < line;
      });
      setSection(here ?? null);
    };
    const first = requestAnimationFrame(locate);
    window.addEventListener("scroll", locate, { passive: true });
    window.addEventListener("resize", locate);
    return () => {
      cancelAnimationFrame(first);
      window.removeEventListener("scroll", locate);
      window.removeEventListener("resize", locate);
    };
  }, [onHome]);

  return onHome ? section : null;
}

export function SiteNav() {
  const pathname = usePathname();
  const section = useSection(pathname === "/");

  return (
    <header className="site-nav">
      <Link href="/" className="nav-name">
        {site.name}
      </Link>
      <nav aria-label="Main">
        {links.map((item) => {
          const inPage = item.href.startsWith("/#");
          const active = inPage
            ? item.href === `/#${section}`
            : item.href === "/"
              ? pathname === "/" && !section
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? (inPage ? "location" : "page") : undefined}
              className={`nav-${item.label}`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="nav-tools">
        <CopyEmail className="nav-email">copy email</CopyEmail>
        <a href={site.links.resume} target="_blank" rel="noreferrer" className="nav-resume">
          résumé
        </a>
        <ThemeToggle>
          <PixelArt rows={SUN} className="sun" />
          <PixelArt rows={MOON} className="moon" />
        </ThemeToggle>
      </div>
    </header>
  );
}
