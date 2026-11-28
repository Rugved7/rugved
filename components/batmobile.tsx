"use client";

import { useEffect, useRef, useState } from "react";
import { EVENTS, prefersReducedMotion } from "@/lib/batcave";
import { BEATS, playBatmobile } from "@/lib/batmobile-sound";

// Original muscle-car silhouette (viewBox 320×90), nose pointing left.
function Car() {
  return (
    <svg viewBox="0 0 320 90" className="relative w-full overflow-visible" aria-hidden>
      <defs>
        <linearGradient id="bm-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2c2c31" />
          <stop offset="1" stopColor="#0e0e10" />
        </linearGradient>
      </defs>
      <ellipse cx="160" cy="86" rx="150" ry="5" fill="black" opacity="0.7" />
      <path
        fill="url(#bm-body)"
        stroke="rgba(255,255,255,.2)"
        strokeWidth="1"
        d="M6 66 L8 56 Q12 50 30 48 L96 44 Q112 42 126 36 L148 28 Q160 24 182 25 L204 27 Q214 29 222 38 L230 44 L262 44 L264 36 L296 36 L300 44 L308 48 L312 60 L310 68 L282 68 A26 26 0 0 0 230 68 L92 68 A26 26 0 0 0 40 68 Z"
      />
      <path fill="#050506" d="M134 38 L150 31 Q160 28 180 28.5 L200 30 Q208 31.5 214 39 Z" />
      <path d="M150 31 L180 28.5" stroke="rgba(232,184,74,.25)" strokeWidth="0.8" />
      <rect x="266" y="30" width="26" height="7" rx="1.5" fill="#1c1c20" stroke="rgba(255,255,255,.15)" />
      <rect x="272" y="25" width="14" height="6" rx="1" fill="#16161a" stroke="rgba(255,255,255,.12)" />
      <path d="M4 58 L18 58 L18 66 L4 66 Z" fill="#141416" />
      <rect className="bm-headlight" x="8" y="51" width="14" height="3" rx="1.5" fill="#f5d27a" />
      <rect x="303" y="49" width="6" height="4" rx="1" fill="rgb(196 58 49)" />
      {[
        { cx: 66, r: 19 },
        { cx: 256, r: 21 },
      ].map((w) => (
        <g key={w.cx} className="bm-wheel" style={{ transformOrigin: `${w.cx}px 68px` }}>
          <circle cx={w.cx} cy="68" r={w.r} fill="#070708" stroke="#2a2a2e" strokeWidth="3" />
          <circle cx={w.cx} cy="68" r={w.r * 0.38} fill="#1a1a1d" />
          <path d={`M${w.cx - w.r * 0.6} 68 H${w.cx + w.r * 0.6} M${w.cx} ${68 - w.r * 0.6} V${68 + w.r * 0.6}`} stroke="#222226" strokeWidth="2" />
        </g>
      ))}
    </svg>
  );
}

export function Batmobile({ sound }: { sound?: string }) {
  const [run, setRun] = useState(0); // 0 = parked, otherwise a new run id
  const busy = useRef(false);
  const clip = useRef<HTMLAudioElement | null>(null);

  // preload the clip so it starts the instant the button is clicked
  useEffect(() => {
    if (!sound) return;
    const a = new Audio(sound);
    a.preload = "auto";
    clip.current = a;
    return () => {
      a.pause();
      clip.current = null;
    };
  }, [sound]);

  useEffect(() => {
    let stopSound: (() => void) | undefined;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const go = () => {
      if (busy.current) return;
      busy.current = true;
      setRun(Date.now());

      const a = clip.current;
      if (a) {
        // play the clip from the top, then fade it out as the car leaves the screen
        a.currentTime = 0;
        a.volume = 0.9;
        a.play().catch(() => {});
        const fadeFrom = BEATS.gone - 0.4;
        const fadeMs = (BEATS.end - fadeFrom) * 1000;
        let fade: ReturnType<typeof setInterval> | undefined;
        timers.push(
          setTimeout(() => {
            const start = performance.now();
            fade = setInterval(() => {
              const k = Math.min(1, (performance.now() - start) / fadeMs);
              a.volume = 0.9 * (1 - k) ** 2;
              if (k >= 1) {
                clearInterval(fade);
                a.pause();
              }
            }, 40);
          }, fadeFrom * 1000),
        );
        stopSound = () => {
          clearInterval(fade);
          a.pause();
        };
      } else {
        try {
          stopSound = playBatmobile();
        } catch {
          /* no Web Audio — the show goes on silently */
        }
      }

      // the street shakes when it launches
      if (!prefersReducedMotion()) {
        timers.push(
          setTimeout(() => {
            const shake = [
              { transform: "translate(0,0)" },
              { transform: "translate(-3px,2px)" },
              { transform: "translate(3px,-2px)" },
              { transform: "translate(-2px,1px)" },
              { transform: "translate(2px,-1px)" },
              { transform: "translate(0,0)" },
            ];
            document.querySelectorAll("main, header").forEach((el) => el.animate(shake, { duration: 450, easing: "ease-out" }));
          }, BEATS.launch * 1000),
        );
      }

      timers.push(
        setTimeout(() => {
          busy.current = false;
          setRun(0);
        }, BEATS.end * 1000),
      );
    };

    window.addEventListener(EVENTS.batmobile, go);
    return () => {
      window.removeEventListener(EVENTS.batmobile, go);
      timers.forEach(clearTimeout);
      stopSound?.();
    };
  }, [sound]);

  if (!run) return null;

  const travel = typeof window !== "undefined" ? window.innerWidth + 500 : 2000;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 bottom-0 z-[85] h-40 overflow-hidden">
      <div
        key={run}
        className="bm-drive absolute bottom-3 right-6 w-[min(360px,72vw)]"
        style={{ "--travel": `-${travel}px`, animationDuration: `${BEATS.end}s` } as React.CSSProperties}
      >
        <div className="bm-rumble relative">
          {/* headlight beam */}
          <div
            className="bm-beam absolute right-[95%] top-[42%] h-[70%] w-[70%]"
            style={{
              background: "linear-gradient(to left, rgb(245 210 122 / 0.35), transparent 85%)",
              clipPath: "polygon(100% 44%, 100% 56%, 0 100%, 0 0)",
              filter: "blur(2px)",
            }}
          />
          {/* exhaust flame */}
          <div className="bm-flames absolute left-[96.5%] top-[54%] h-[16%] w-[26%]">
            <div
              className="bm-flicker h-full w-full origin-left"
              style={{
                background: "linear-gradient(to right, #fff3c4, #f5b942 35%, rgb(196 58 49) 70%, transparent)",
                clipPath: "polygon(0 25%, 100% 50%, 0 75%)",
                filter: "blur(1.5px) drop-shadow(0 0 8px rgb(245 160 60))",
              }}
            />
          </div>
          <Car />
        </div>
      </div>
    </div>
  );
}
