"use client";

import { useEffect, useState } from "react";
import { EVENTS, prefersReducedMotion, trigger } from "@/lib/batcave";
import { BatMark } from "./bat-mark";

const KONAMI = ["arrowup", "arrowup", "arrowdown", "arrowdown", "arrowleft", "arrowright", "arrowleft", "arrowright", "b", "a"];

type Bat = { id: number; left: number; top: number; size: number; dx: number; dy: number; delay: number; dur: number };

let printed = false;

export function EasterEggs({ email }: { email: string }) {
  const [bats, setBats] = useState<Bat[]>([]);

  // 1) console greeting for the curious
  useEffect(() => {
    if (printed) return;
    printed = true;
    const bat = [
      "       /\\                 /\\",
      "      / \\'._   (\\_/)   _.'/ \\",
      "     /_.''._'--('.')--'_.''._\\",
      "     | \\_ / `;=/ \" \\=;` \\ _/ |",
      "      \\/ `\\__|`\\___/`|__/`  \\/",
      "              \\(/|\\)/",
    ].join("\n");
    console.log(`%c${bat}`, "color:#E8B84A;font-family:monospace");
    console.log(
      `%cI'm Batman.%c\nReading the source? Respect. Hiring a software engineer? → ${email.replace("mailto:", "")}\nTry ⌘K, or the Konami code.`,
      "color:#EDEDEA;font-size:14px;font-weight:600",
      "color:#9E9E9A",
    );
  }, [email]);

  // 2) tab title when you leave
  useEffect(() => {
    let original = document.title;
    const onVis = () => {
      if (document.hidden) {
        original = document.title;
        document.title = "come back, Gotham needs you 🦇";
      } else {
        document.title = original;
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // 3) Konami code or typing "batman" → bats
  useEffect(() => {
    let seq: string[] = [];
    let typed = "";
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (/INPUT|TEXTAREA/.test(t.tagName) || t.isContentEditable || e.metaKey || e.ctrlKey) return;
      const k = e.key.toLowerCase();
      seq = [...seq, k].slice(-KONAMI.length);
      typed = (typed + (k.length === 1 ? k : "")).slice(-6);
      if (seq.join() === KONAMI.join() || typed === "batman") {
        seq = [];
        typed = "";
        trigger(EVENTS.bats);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // the swarm itself
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const release = () => {
      if (prefersReducedMotion()) return;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const swarm: Bat[] = Array.from({ length: 28 }, (_, i) => ({
        id: Date.now() + i,
        left: w * (0.55 + Math.random() * 0.5),
        top: h * (0.6 + Math.random() * 0.5),
        size: 14 + Math.random() * 30,
        dx: -(w * (0.7 + Math.random() * 0.6)),
        dy: -(h * (0.6 + Math.random() * 0.7)),
        delay: Math.random() * 0.9,
        dur: 1.6 + Math.random() * 1.4,
      }));
      setBats(swarm);
      clearTimeout(timer);
      timer = setTimeout(() => setBats([]), 4000);
    };
    window.addEventListener(EVENTS.bats, release);
    return () => {
      window.removeEventListener(EVENTS.bats, release);
      clearTimeout(timer);
    };
  }, []);

  if (!bats.length) return null;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[85] overflow-hidden">
      {bats.map((b) => (
        <span
          key={b.id}
          className="bat-fly absolute"
          style={
            {
              left: b.left,
              top: b.top,
              width: b.size,
              "--dx": `${b.dx}px`,
              "--dy": `${b.dy}px`,
              animationDelay: `${b.delay}s`,
              animationDuration: `${b.dur}s`,
            } as React.CSSProperties
          }
        >
          <BatMark className="bat-flap w-full text-[#26262b] drop-shadow-[0_0_5px_rgb(var(--accent)/0.75)]" />
        </span>
      ))}
    </div>
  );
}
