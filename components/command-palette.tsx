"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { EVENTS, trigger } from "@/lib/batcave";
import { BatMark } from "./bat-mark";

type Entry = { slug: string; title: string };
type Item = { id: string; group: string; label: string; hint?: string; keywords?: string; run: () => void };

export function CommandPalette({
  posts,
  projects,
  links,
}: {
  posts: Entry[];
  projects: Entry[];
  links: { email: string; github: string; linkedin: string; x: string; resume: string };
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    setQ("");
    setActive(0);
  }, []);

  // ⌘K / Ctrl+K anywhere, or the header button
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(EVENTS.palette, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(EVENTS.palette, onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) requestAnimationFrame(() => input.current?.focus());
  }, [open]);

  const items = useMemo<Item[]>(() => {
    const go = (href: string) => () => router.push(href);
    const ext = (href: string) => () => window.open(href, "_blank", "noopener,noreferrer");
    const email = links.email.replace(/^mailto:/, "");
    return [
      { id: "signal", group: "actions", label: "Light the signal", hint: "batman", keywords: "bat signal sky gotham", run: () => trigger(EVENTS.signal) },
      { id: "batmobile", group: "actions", label: "Bring the Batmobile", hint: "sound on 🔊", keywords: "car engine vroom drive batmobile", run: () => trigger(EVENTS.batmobile) },
      { id: "bats", group: "actions", label: "Release the bats", hint: "↑↑↓↓←→←→BA", keywords: "bats swarm easter egg konami", run: () => trigger(EVENTS.bats) },
      {
        id: "copy-email",
        group: "actions",
        label: "Copy email address",
        hint: email,
        keywords: "contact mail",
        run: () => {
          navigator.clipboard?.writeText(email).then(
            () => {
              setToast("email copied ✓");
              setTimeout(() => setToast(null), 1800);
            },
            () => {},
          );
        },
      },
      { id: "resume", group: "actions", label: "Open résumé", keywords: "cv resume", run: ext(links.resume) },

      { id: "p-home", group: "pages", label: "Home", hint: "/", run: go("/") },
      { id: "p-projects", group: "pages", label: "Projects", hint: "/projects", keywords: "work utility belt", run: go("/projects") },
      { id: "p-writing", group: "pages", label: "Writing", hint: "/blog", keywords: "blog posts case files", run: go("/blog") },
      { id: "p-about", group: "pages", label: "About", hint: "/about", keywords: "experience stack origin", run: go("/about") },

      ...posts.slice(0, 6).map((p) => ({ id: `b-${p.slug}`, group: "writing", label: p.title, run: go(`/blog/${p.slug}`) })),
      ...projects.map((p) => ({ id: `w-${p.slug}`, group: "projects", label: p.title, run: go(`/projects#${p.slug}`) })),

      { id: "l-email", group: "links", label: "Email", hint: email, run: () => trigger(EVENTS.signal) },
      { id: "l-github", group: "links", label: "GitHub", run: ext(links.github) },
      { id: "l-linkedin", group: "links", label: "LinkedIn", run: ext(links.linkedin) },
      { id: "l-x", group: "links", label: "X / Twitter", run: ext(links.x) },
      { id: "l-rss", group: "links", label: "RSS feed", hint: "/rss.xml", run: () => window.open("/rss.xml", "_blank", "noopener") },
    ];
  }, [router, posts, projects, links]);

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return items;
    const words = needle.split(/\s+/);
    return items.filter((i) => {
      const hay = `${i.label} ${i.group} ${i.keywords ?? ""} ${i.hint ?? ""}`.toLowerCase();
      return words.every((w) => hay.includes(w));
    });
  }, [items, q]);

  const safeActive = Math.min(active, Math.max(0, results.length - 1));

  useEffect(() => {
    list.current?.querySelector(`[data-index="${safeActive}"]`)?.scrollIntoView({ block: "nearest" });
  }, [safeActive]);

  function run(item: Item | undefined) {
    if (!item) return;
    close();
    item.run();
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (results.length ? (Math.min(a, results.length - 1) + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (results.length ? (Math.min(a, results.length - 1) - 1 + results.length) % results.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(results[safeActive]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    }
  }

  let lastGroup = "";

  return (
    <>
      {toast ? (
        <div className="fixed bottom-6 left-1/2 z-[80] -translate-x-1/2 rounded-full border border-hair-strong bg-raised px-4 py-2 font-mono text-[0.75rem] text-accent shadow-xl">
          {toast}
        </div>
      ) : null}

      {open ? (
        <div className="fixed inset-0 z-[75] flex items-start justify-center px-4 pt-[14vh]" onKeyDown={onKeyDown}>
          <div className="palette-backdrop absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={close} aria-hidden />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="palette-panel relative w-full max-w-[34rem] overflow-hidden rounded-2xl border border-hair-strong bg-raised shadow-[0_30px_80px_-20px_rgb(0_0_0/0.8),0_0_0_1px_rgb(var(--accent)/0.06)]"
          >
            <div className="flex items-center gap-3 border-b border-hair px-4">
              <BatMark className="h-3 w-6 shrink-0 text-accent" />
              <input
                ref={input}
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setActive(0);
                }}
                placeholder="search the batcomputer…"
                aria-label="Search commands"
                aria-controls="palette-list"
                aria-activedescendant={results[safeActive] ? `pi-${results[safeActive].id}` : undefined}
                className="h-12 flex-1 bg-transparent text-[0.95rem] text-chalk outline-none placeholder:text-smoke"
              />
              <kbd className="rounded border border-hair-strong px-1.5 font-mono text-[0.65rem] text-smoke">esc</kbd>
            </div>

            <ul ref={list} id="palette-list" role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
              {results.length === 0 ? (
                <li className="px-3 py-8 text-center font-mono text-[0.75rem] text-smoke">nothing in the batcomputer for that.</li>
              ) : (
                results.map((item, i) => {
                  const header = item.group !== lastGroup;
                  lastGroup = item.group;
                  const on = i === safeActive;
                  return (
                    <li key={item.id} role="presentation">
                      {header ? (
                        <p className="px-3 pb-1 pt-3 font-mono text-[0.62rem] uppercase tracking-wider text-smoke first:pt-1">
                          {item.group}
                        </p>
                      ) : null}
                      <button
                        type="button"
                        id={`pi-${item.id}`}
                        role="option"
                        aria-selected={on}
                        data-index={i}
                        onMouseMove={() => setActive(i)}
                        onClick={() => run(item)}
                        className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-[0.9rem] transition-colors ${
                          on ? "bg-white/[0.06] text-chalk" : "text-soft"
                        }`}
                      >
                        <span className={`h-3.5 w-px ${on ? "bg-accent" : "bg-transparent"}`} />
                        <span className="min-w-0 flex-1 truncate">{item.label}</span>
                        {item.hint ? <span className="shrink-0 font-mono text-[0.68rem] text-smoke">{item.hint}</span> : null}
                      </button>
                    </li>
                  );
                })
              )}
            </ul>

            <div className="flex items-center justify-between border-t border-hair px-4 py-2 font-mono text-[0.65rem] text-smoke">
              <span>↑↓ move · ↵ open · esc close</span>
              <span>{posts.length} posts indexed</span>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
