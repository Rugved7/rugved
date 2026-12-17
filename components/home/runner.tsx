"use client";

import { useEffect, useRef, useState } from "react";
import { BIG_BUG, BUG, CLOUD, CONFLICT, ERROR_500, FALLEN, MOON, RUN } from "./runner-sprites";

// waiting: not on screen yet · tripping: the first fall, which happens to everyone · down · running
type Phase = "waiting" | "tripping" | "down" | "running";
type Thing = { sprite: string[]; x: number };

// All distances are in sprite pixels, all times in seconds.
const JUMP_HEIGHT = 38;
const AIR_TIME = 0.66;
const GRAVITY = (8 * JUMP_HEIGHT) / AIR_TIME ** 2;
const LAUNCH = (4 * JUMP_HEIGHT) / AIR_TIME;
const TOP_SPEED = 230;
const OBSTACLES = [BUG, BIG_BUG, ERROR_500, CONFLICT];
const BEST_KEY = "runner-best";

const pad = (n: number) => String(Math.floor(n)).padStart(5, "0");

/** Chrome's dinosaur, except it's me and the cacti are bugs. */
function createGame(
  canvas: HTMLCanvasElement,
  onFall: (score: number) => void,
  onScore: (score: number) => void,
) {
  const ctx = canvas.getContext("2d")!;
  let phase: Phase = "waiting";
  let frame = 0;
  let last = 0;
  let visible = false;
  let unit = 4; // css pixels per sprite pixel
  let width = 0;
  let height = 0;
  let floor = 0;
  let meX = 0;
  let y = 0; // how far off the ground I am
  let rising = 0;
  let speed = 0;
  let distance = 0;
  let score = 0;
  let nextGap = 0;
  let things: Thing[] = [];
  let art = new Map<string[], HTMLCanvasElement>();
  let colors: Record<string, string> = {};
  let night = true;

  function readColors() {
    const style = getComputedStyle(canvas);
    const get = (name: string) => style.getPropertyValue(name).trim();
    colors = {
      ink: get("--ink"),
      sheet: get("--sheet"),
      tone: get("--tone"),
      muted: get("--muted"),
      "me#": get("--me-ink"),
      "me%": get("--me-fold"),
      "me+": get("--me-tone"),
      "me-": get("--me-shade"),
      "me.": get("--me-light"),
      rim: get("--me-rim"),
    };
    night = document.documentElement.dataset.theme !== "light";
    art = new Map();
  }

  /** Each sprite is painted once, at one canvas pixel per character, then stamped. */
  function paint(rows: string[], me: boolean) {
    const cached = art.get(rows);
    if (cached) return cached;
    const c = document.createElement("canvas");
    c.width = rows[0].length + 2;
    c.height = rows.length + 2;
    const g = c.getContext("2d")!;
    const at = (cx: number, cy: number) => rows[cy]?.[cx] ?? " ";
    for (let cy = -1; cy <= rows.length; cy++) {
      for (let cx = -1; cx <= rows[0].length; cx++) {
        const tone = at(cx, cy);
        if (tone === " ") {
          const touches = [at(cx - 1, cy), at(cx + 1, cy), at(cx, cy - 1), at(cx, cy + 1)].some(
            (t) => t !== " ",
          );
          if (!me || !touches) continue;
          g.fillStyle = colors.rim;
        } else if (me) {
          g.fillStyle = colors[`me${tone}`];
        } else {
          g.fillStyle = tone === "#" ? colors.ink : tone === "." ? colors.sheet : colors.tone;
        }
        g.fillRect(cx + 1, cy + 1, 1, 1);
      }
    }
    art.set(rows, c);
    return c;
  }

  function resize() {
    const box = canvas.getBoundingClientRect();
    if (!box.width) return;
    const density = window.devicePixelRatio || 1;
    unit = box.width >= 1000 && box.height >= 600 ? 4 : box.width >= 600 ? 3 : 2;
    canvas.width = Math.round(box.width * density);
    canvas.height = Math.round(box.height * density);
    width = box.width / unit;
    height = box.height / unit;
    floor = Math.round(height * 0.8);
    meX = Math.round(Math.min(width * 0.14, 60));
    draw();
  }

  const stamp = (rows: string[], x: number, top: number, me = false) =>
    ctx.drawImage(paint(rows, me), Math.round(x) - 1, Math.round(top) - 1);

  function draw() {
    const scale = (canvas.width / width) | 0 || 1;
    ctx.setTransform(canvas.width / width, 0, 0, canvas.width / width, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, width, height);

    if (night) {
      // stars, scattered by a fixed pattern so they hold still
      for (let i = 0; i < width * 0.22; i++) {
        ctx.fillStyle = i % 4 ? colors.tone : colors.muted;
        ctx.fillRect(
          (i * 73.7) % width,
          (i * i * 13.3 + i * 31) % (height * 0.62),
          i % 7 ? 0.5 : 1,
          i % 7 ? 0.5 : 1,
        );
      }
      stamp(MOON, width * 0.84, height * 0.14);
    }

    // clouds drift slower than the ground
    for (let i = 0; i < Math.ceil(width / 110) + 1; i++) {
      const span = (Math.ceil(width / 110) + 1) * 110;
      const x = ((((i * 110 + ((i * 37) % 50) - distance * 0.12) % span) + span) % span) - 34;
      stamp(CLOUD, x, height * 0.4 + ((i * 29) % 34));
    }

    // the ground: a line with the odd bump and gap, and pebbles under it
    const start = Math.floor(distance);
    ctx.fillStyle = colors.ink;
    for (let x = 0; x < width; x++) {
      const at = (start + x) % 317;
      if ((at > 70 && at < 74) || (at > 201 && at < 204)) continue;
      ctx.fillRect(x, floor - (at > 140 && at < 149 ? 1 : 0), 1, scale > 3 ? 0.5 : 1);
    }
    for (let x = -8; x < width; x++) {
      const at = start + x;
      if (at % 23 === 0) {
        ctx.fillStyle = at % 3 ? colors.tone : colors.muted;
        ctx.fillRect(x, floor + 3 + ((at * 7) % 9), 1 + (at % 4), 0.5);
      }
    }

    for (const t of things) stamp(t.sprite, t.x, floor - t.sprite.length + 1);

    if (phase === "down") stamp(FALLEN, meX - 8, floor - FALLEN.length + 1, true);
    else if (phase !== "waiting") {
      const pose = y > 0 ? 0 : Math.floor(distance / 13) % 2;
      stamp(RUN[pose], meX, floor - 29 - y, true);
    }
  }

  function hit(t: Thing) {
    // a little smaller than it looks, so near misses are misses
    const left = t.x + 2;
    const right = t.x + t.sprite[0].length - 2;
    return right > meX + 5 && left < meX + 12 && y < t.sprite.length - 3;
  }

  function fall() {
    phase = "down";
    y = 0;
    onFall(score);
  }

  function step(dt: number) {
    distance += speed * dt;
    for (const t of things) t.x -= speed * dt;
    things = things.filter((t) => t.x > -50);

    if (y > 0 || rising > 0) {
      y += rising * dt;
      rising -= GRAVITY * dt;
      if (y <= 0) y = rising = 0;
    }

    if (phase === "running") {
      speed = Math.min(TOP_SPEED, speed + dt * 2.4);
      score += dt * 10;
      onScore(score);
      nextGap -= speed * dt;
      if (nextGap <= 0) {
        const kinds = score < 60 ? 2 : OBSTACLES.length;
        things.push({ sprite: OBSTACLES[Math.floor(Math.random() * kinds)], x: width + 4 });
        nextGap = speed * (AIR_TIME + 0.55 + Math.random() * 1.1);
      }
    }
    if (things.some(hit)) fall();
  }

  function loop(now: number) {
    frame = 0;
    // fixed small steps: the game plays the same at 60 and 144 frames a second
    let left = Math.min(0.1, (now - last) / 1000);
    last = now;
    while (left > 0 && (phase === "running" || phase === "tripping")) {
      step(Math.min(left, 1 / 120));
      left -= 1 / 120;
    }
    draw();
    wake();
  }
  function wake() {
    const moving = phase === "running" || phase === "tripping";
    if (frame || !moving || !visible || document.hidden) return;
    frame = requestAnimationFrame(loop);
  }
  function resume() {
    last = performance.now();
    wake();
  }

  readColors();
  resize();

  return {
    /** The first time it scrolls into view, I trip over a bug all by myself. */
    show(isVisible: boolean, still: boolean) {
      visible = isVisible;
      if (visible && phase === "waiting") {
        speed = 95;
        if (still) {
          things = [{ sprite: BUG, x: meX + 13 }];
          fall();
          draw();
        } else {
          phase = "tripping";
          things = [{ sprite: BUG, x: meX + 150 }];
        }
      }
      resume();
    },
    start() {
      phase = "running";
      things = [];
      y = rising = score = 0;
      speed = 95;
      nextGap = speed * 2.2; // time to read the answer
      onScore(0);
      resume();
    },
    jump() {
      if (phase === "running" && y === 0) rising = LAUNCH;
    },
    recolor() {
      readColors();
      draw();
    },
    resize,
    resume,
    stop() {
      cancelAnimationFrame(frame);
      phase = "waiting";
    },
  };
}

export function Runner() {
  const box = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scoreText = useRef<HTMLParagraphElement>(null);
  const game = useRef<ReturnType<typeof createGame> | null>(null);
  const fellAt = useRef(0);
  const [phase, setPhase] = useState<"before" | "down" | "answer" | "running">("before");
  const [result, setResult] = useState(0);

  useEffect(() => {
    const el = box.current!;
    let best = 0;
    try {
      best = Number(localStorage.getItem(BEST_KEY)) || 0;
    } catch {}

    const g = createGame(
      canvas.current!,
      (score) => {
        fellAt.current = performance.now();
        if (score > best) {
          best = Math.floor(score);
          try {
            localStorage.setItem(BEST_KEY, String(best));
          } catch {}
        }
        setResult(Math.floor(score));
        setPhase("down");
      },
      (score) => {
        if (scoreText.current)
          scoreText.current.textContent = `${best ? `HI ${pad(best)}  ` : ""}${pad(score)}`;
      },
    );
    game.current = g;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = new IntersectionObserver(([entry]) => g.show(entry.intersectionRatio >= 0.45, still), {
      threshold: [0, 0.45],
    });
    seen.observe(el);
    const sized = new ResizeObserver(() => g.resize());
    sized.observe(el);
    // the page changes colour over 0.4s, so look again once it has settled
    let settle: ReturnType<typeof setTimeout>;
    const themed = new MutationObserver(() => {
      g.recolor();
      clearTimeout(settle);
      settle = setTimeout(g.recolor, 480);
    });
    themed.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    document.addEventListener("visibilitychange", g.resume);

    return () => {
      clearTimeout(settle);
      seen.disconnect();
      sized.disconnect();
      themed.disconnect();
      document.removeEventListener("visibilitychange", g.resume);
      g.stop();
    };
  }, []);

  useEffect(() => {
    if (phase !== "answer") return;
    const timer = setTimeout(() => setPhase("running"), 3200);
    return () => clearTimeout(timer);
  }, [phase]);

  function getUp() {
    game.current?.start();
    setPhase("answer");
    box.current?.focus({ preventScroll: true }); // from here space means jump, not scroll
  }

  const playing = phase === "answer" || phase === "running";

  return (
    <section
      ref={box}
      className="finale"
      id="play"
      tabIndex={-1}
      aria-label="A small running game"
      onPointerDown={(event) => {
        if (playing && event.button === 0) game.current?.jump();
      }}
      onKeyDown={(event) => {
        if (event.key !== " " && event.key !== "ArrowUp") return;
        if (event.target instanceof HTMLButtonElement) return; // the button handles its own keys
        event.preventDefault();
        if (playing) {
          if (!event.repeat) game.current?.jump();
        } else if (phase === "down" && performance.now() - fellAt.current > 500) getUp();
      }}
    >
      <canvas ref={canvas} aria-hidden />
      <p
        ref={scoreText}
        className="score"
        aria-hidden
        hidden={phase === "before" || (phase === "down" && !result)}
      />

      <blockquote className="sr-only">
        &ldquo;Why do we fall, sir? So that we can learn to pick ourselves up.&rdquo; Alfred, Batman Begins
      </blockquote>

      <div className="finale-words">
        {phase === "down" ? (
          <>
            <p aria-hidden>&ldquo;Why do we fall, sir?&rdquo;</p>
            <button type="button" onClick={getUp}>
              Get back up
            </button>
            <p className="sr-only" role="status">
              {result ? `You fell. Score ${result}.` : ""}
            </p>
          </>
        ) : null}
        {phase === "answer" ? (
          <>
            <p aria-hidden>&ldquo;So that we can learn to pick ourselves up.&rdquo;</p>
            <cite aria-hidden>Alfred, Batman Begins</cite>
          </>
        ) : null}
      </div>
      {phase === "before" ? null : <p className="keys">Space, up arrow or tap to jump</p>}
    </section>
  );
}
