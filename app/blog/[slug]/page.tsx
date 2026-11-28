import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import * as runtime from "react/jsx-runtime";
import { runSync } from "@mdx-js/mdx";
import { BatMark } from "@/components/bat-mark";
import { ReadingProgress } from "@/components/blog/reading-progress";
import { ShareBar } from "@/components/blog/share-bar";
import { Toc } from "@/components/blog/toc";
import { mdxComponents } from "@/components/mdx/components";
import { site } from "@/data/site";
import { fmtDate, getAllPosts, getPost } from "@/lib/posts";
import { SignalButton } from "@/components/signal-button";

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  return {
    title: post.meta.title,
    description: post.meta.description,
    openGraph: { type: "article", title: post.meta.title, description: post.meta.description, publishedTime: post.meta.date },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const { meta, toc, newer, older } = post;
  const { default: Content } = runSync(post.code, { ...runtime, baseUrl: import.meta.url });
  const sections = toc.filter((t) => t.depth === 2).length;

  return (
    <>
      <ReadingProgress />
      <div className="pb-20 pt-16 sm:pt-20 lg:grid lg:grid-cols-[minmax(0,1fr)_13rem] lg:gap-14">
        <article className="min-w-0 max-w-[42.5rem]">
          {/* breadcrumb */}
          <div className="rise flex items-center gap-2 font-mono text-[0.72rem] text-smoke">
            <Link href="/blog" className="transition-colors hover:text-accent">
              ← writing
            </Link>
            <span>/</span>
            <span>{meta.minutes} min read</span>
          </div>

          {/* title block */}
          <header className="mt-8">
            <h1
              className="rise text-[2rem] font-semibold leading-[1.15] tracking-[-0.03em] text-chalk sm:text-[2.6rem]"
              style={{ "--i": 1 } as React.CSSProperties}
            >
              {meta.title}
            </h1>
            {meta.description ? (
              <p className="rise mt-4 text-lg leading-relaxed text-ash" style={{ "--i": 2 } as React.CSSProperties}>
                {meta.description}
              </p>
            ) : null}
            <div
              className="rise mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[0.72rem] text-smoke"
              style={{ "--i": 3 } as React.CSSProperties}
            >
              <time dateTime={meta.date} className="tabular-nums text-soft">
                {fmtDate(meta.date).full}
              </time>
              <span>{meta.minutes} min</span>
              <span className="flex flex-wrap gap-1.5">
                {meta.tags.map((t) => (
                  <span key={t} className="rounded-full border border-hair px-2 py-0.5">
                    {t}
                  </span>
                ))}
              </span>
            </div>
          </header>

          <div className="relative mt-10 h-px bg-hair">
            <span className="cross left-0 top-0" />
            <BatMark className="absolute left-1/2 top-0 h-2.5 w-5 -translate-x-1/2 -translate-y-1/2 bg-page px-0.5 text-smoke" />
          </div>

          {/* body */}
          <div className="prose rise mt-10" style={{ "--i": 4 } as React.CSSProperties}>
            <Content components={mdxComponents} />
          </div>

          {/* end */}
          <section className="mt-16 rounded-2xl border border-hair bg-raised/50 p-6">
            <p className="text-chalk">You made it to the end.</p>
            <p className="mt-1 font-mono text-[0.72rem] text-smoke">
              {meta.words.toLocaleString("en-US")} words · {sections} sections · case closed
            </p>
            <div className="mt-5">
              <ShareBar title={meta.title} path={`/blog/${meta.slug}`} />
            </div>
          </section>

          {/* author */}
          <section className="mt-6 flex items-start gap-4 rounded-2xl border border-hair p-6">
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-hair-strong bg-well">
              <BatMark className="h-3.5 w-7 text-accent" />
            </div>
            <div>
              <p className="font-medium text-chalk">{site.name}</p>
              <p className="mt-0.5 text-[0.9rem] text-ash">
                {site.role}. Writes about the systems behind the product.
              </p>
              <div className="mt-3 flex gap-4 font-mono text-[0.72rem] text-smoke">
                <a href={site.links.github} target="_blank" rel="noreferrer" className="hover:text-accent">github</a>
                <a href={site.links.x} target="_blank" rel="noreferrer" className="hover:text-accent">x</a>
                <a href={site.links.linkedin} target="_blank" rel="noreferrer" className="hover:text-accent">linkedin</a>
                <SignalButton className="hover:text-accent">email</SignalButton>
              </div>
            </div>
          </section>

          {/* prev / next */}
          <nav aria-label="More posts" className="mt-6 grid gap-3 sm:grid-cols-2">
            {older ? (
              <Link href={`/blog/${older.slug}`} className="group rounded-2xl border border-hair p-5 transition-colors hover:border-hair-strong hover:bg-white/[0.02]">
                <span className="font-mono text-[0.7rem] text-smoke">← older</span>
                <span className="mt-1.5 block leading-snug text-soft group-hover:text-chalk">{older.title}</span>
              </Link>
            ) : (
              <span className="max-sm:hidden" />
            )}
            {newer ? (
              <Link href={`/blog/${newer.slug}`} className="group rounded-2xl border border-hair p-5 text-right transition-colors hover:border-hair-strong hover:bg-white/[0.02]">
                <span className="font-mono text-[0.7rem] text-smoke">newer →</span>
                <span className="mt-1.5 block leading-snug text-soft group-hover:text-chalk">{newer.title}</span>
              </Link>
            ) : null}
          </nav>
        </article>

        <aside className="hidden lg:block">
          <div className="sticky top-28">
            <Toc items={toc} />
          </div>
        </aside>
      </div>
    </>
  );
}
