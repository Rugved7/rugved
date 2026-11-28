import Link from "next/link";
import { BatMark } from "@/components/bat-mark";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <BatMark className="pointer-events-none absolute left-1/2 top-1/2 w-[min(640px,110vw)] -translate-x-1/2 -translate-y-1/2 text-accent opacity-[0.05]" />
      <p className="rise font-mono text-[0.75rem] text-accent">error 404 · case unsolved</p>
      <h1
        className="rise mt-4 text-6xl font-semibold tracking-[-0.04em] text-chalk sm:text-8xl"
        style={{ "--i": 1 } as React.CSSProperties}
      >
        404<span className="text-accent">.</span>
      </h1>
      <p className="rise mt-5 max-w-sm text-lg text-ash" style={{ "--i": 2 } as React.CSSProperties}>
        This page has been taken to Arkham. Even the world&apos;s greatest detective couldn&apos;t find it.
      </p>
      <div className="rise mt-8 flex flex-wrap justify-center gap-3" style={{ "--i": 3 } as React.CSSProperties}>
        <Link
          href="/"
          className="rounded-full bg-chalk px-4 py-2 text-sm font-medium text-page transition-all hover:bg-accent hover:shadow-[0_0_28px_-6px_rgb(var(--accent))]"
        >
          Back to the Batcave
        </Link>
        <Link
          href="/blog"
          className="rounded-full border border-hair-strong px-4 py-2 text-sm text-soft transition-colors hover:border-chalk/40 hover:text-chalk"
        >
          Read the case files
        </Link>
      </div>
      <p className="rise mt-8 font-mono text-[0.7rem] text-smoke" style={{ "--i": 4 } as React.CSSProperties}>
        tip: press ⌘K to search everything
      </p>
    </div>
  );
}
