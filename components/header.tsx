"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, site } from "@/data/site";
import { EVENTS, trigger } from "@/lib/batcave";
import { BatMark } from "./bat-mark";

export function Header() {
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* veil so content fades under the bar */}
      <div className="absolute inset-0 bg-page/70 backdrop-blur-md [mask-image:linear-gradient(to_bottom,#000_60%,transparent)]" />
      <div className="relative mx-auto max-w-frame">
        <div className="grid h-14 grid-cols-[1fr_auto_1fr] items-center px-5 sm:px-8">
          <Link
            href="/"
            className="group flex items-center gap-2.5 justify-self-start text-sm font-medium tracking-tight text-soft transition-colors hover:text-chalk"
          >
            <BatMark className="h-3.5 w-7 text-accent transition-transform duration-500 ease-out group-hover:[transform:rotateY(180deg)_scale(1.15)]" />
            <span>{site.name.toLowerCase()}</span>
          </Link>

          <nav aria-label="Main" className="flex items-center gap-1 font-mono text-[0.8rem]">
            {nav.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-md px-2.5 py-1.5 transition-colors sm:px-3 ${
                    active ? "text-chalk" : "text-ash hover:text-chalk"
                  } ${item.href === "/" ? "max-sm:hidden" : ""}`}
                >
                  {item.label}
                  {active ? (
                    <span className="absolute inset-x-2.5 -bottom-px h-px bg-accent shadow-[0_0_8px_rgb(var(--accent))] sm:inset-x-3" />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 justify-self-end">
            <button
              type="button"
              onClick={() => trigger(EVENTS.palette)}
              aria-label="Open command palette"
              className="flex items-center gap-1.5 rounded-md border border-hair px-1.5 py-1 font-mono text-[0.68rem] text-ash transition-colors hover:border-hair-strong hover:text-chalk"
            >
              <span className="max-sm:hidden">⌘K</span>
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 sm:hidden" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
                <circle cx="7" cy="7" r="4.5" />
                <path d="m10.5 10.5 3 3" strokeLinecap="round" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => trigger(EVENTS.batmobile)}
              aria-label="Bring the Batmobile (sound on)"
              title="Bring the Batmobile · sound on 🔊"
              className="group flex items-center gap-1.5 rounded-md border border-hair px-2 py-1 font-mono text-[0.68rem] text-ash transition-all hover:border-vengeance/50 hover:text-chalk hover:shadow-[0_0_16px_-4px_rgb(var(--vengeance)/0.7)]"
            >
              <svg viewBox="0 0 320 90" className="h-2.5 w-7 text-ash transition-colors group-hover:animate-[bm-rumble_0.07s_ease-in-out_infinite_alternate] group-hover:text-chalk" fill="currentColor" aria-hidden>
                <path d="M6 66 L8 56 Q12 50 30 48 L96 44 Q112 42 126 36 L148 28 Q160 24 182 25 L204 27 Q214 29 222 38 L230 44 L262 44 L264 36 L296 36 L300 44 L308 48 L312 60 L310 68 L282 68 A26 26 0 0 0 230 68 L92 68 A26 26 0 0 0 40 68 Z" />
                <circle cx="66" cy="70" r="17" />
                <circle cx="256" cy="70" r="19" />
              </svg>
              <span className="max-md:hidden">batmobile</span>
            </button>
            <button
              type="button"
              onClick={() => trigger(EVENTS.signal)}
              className="rounded-full border border-hair-strong px-3 py-1 font-mono max-sm:hidden text-[0.75rem] text-soft transition-all hover:border-accent/60 hover:text-chalk hover:shadow-[0_0_18px_-4px_rgb(var(--accent)/0.6)]"
            >
              light the signal
            </button>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-px bg-hair" />
      </div>
    </header>
  );
}
