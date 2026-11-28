import type { Metadata } from "next";
import { BlogIndex } from "@/components/blog/blog-index";
import { getAllPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes on backend systems, infrastructure and the things that break at 3am.",
};

export default async function BlogPage() {
  const posts = await getAllPosts();
  const minutes = posts.reduce((s, p) => s + p.minutes, 0);
  const years = [...new Set(posts.map((p) => p.date.slice(0, 4)))];
  const span = years.length > 1 ? `${years.at(-1)}–${years[0]}` : (years[0] ?? "—");

  return (
    <div className="pb-20 pt-20 sm:pt-28">
      <header className="max-w-[40rem]">
        <p className="rise font-mono text-[0.75rem] text-accent">case files</p>
        <h1
          className="rise mt-3 text-3xl font-semibold tracking-[-0.03em] text-chalk sm:text-5xl"
          style={{ "--i": 1 } as React.CSSProperties}
        >
          Writing<span className="text-accent">.</span>
        </h1>
        <p className="rise mt-4 leading-relaxed text-ash" style={{ "--i": 2 } as React.CSSProperties}>
          Long-form notes on how backend systems actually behave: under load, during deploys, and at 3am when
          nobody&apos;s watching. Every post is a case I had to crack.
        </p>
        <div
          className="rise mt-6 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[0.75rem] text-smoke"
          style={{ "--i": 3 } as React.CSSProperties}
        >
          <span>
            posts <span className="text-soft">{posts.length}</span>
          </span>
          <span>
            archive <span className="text-soft">{span}</span>
          </span>
          <span>
            reading <span className="text-soft">~{minutes} min</span>
          </span>
        </div>
      </header>

      <div className="rise relative mt-12 border-t border-hair pt-10" style={{ "--i": 4 } as React.CSSProperties}>
        <span className="cross left-0 top-0 max-sm:hidden" />
        <span className="cross left-full top-0 max-sm:hidden" />
        <BlogIndex posts={posts} />
      </div>
    </div>
  );
}
