import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import * as runtime from "react/jsx-runtime";
import { runSync } from "@mdx-js/mdx";
import { ReadingProgress } from "@/components/blog/reading-progress";
import { ShareBar } from "@/components/blog/share-bar";
import { Toc } from "@/components/blog/toc";
import { pixel } from "@/components/home/fonts";
import { SiteNav } from "@/components/home/site-nav";
import { PlainSheet } from "@/components/home/snap-blocks";
import { mdxComponents } from "@/components/mdx/components";
import { fmtDate, getAllPosts, getPost } from "@/lib/posts";
import "@/components/home/home.css";
import "@/components/blog/blog.css";

// only the posts that exist; anything else is the 404 page
export const dynamicParams = false;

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
    openGraph: {
      type: "article",
      title: post.meta.title,
      description: post.meta.description,
      publishedTime: post.meta.date,
    },
  };
}

export default async function PostPage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const { meta, toc, newer, older } = post;
  const { default: Content } = runSync(post.code, { ...runtime, baseUrl: import.meta.url });
  const more = [
    { label: "Newer", post: newer },
    { label: "Older", post: older },
  ];

  return (
    <div className={`paper ${pixel.variable}`}>
      <SiteNav />
      <ReadingProgress />
      <PlainSheet>
        <main id="main" className="sheet">
          <div className="column">
            <div className="block post">
              <article>
                <header>
                  <p className="links">
                    <Link href="/blog">All writing</Link>
                  </p>
                  <h1>{meta.title}</h1>
                  <p className="big">{meta.description}</p>
                  <p className="post-facts">
                    <time dateTime={meta.date}>{fmtDate(meta.date)}</time>, {meta.minutes} min read
                  </p>
                </header>
                <div className="article">
                  <Content components={mdxComponents} />
                </div>
              </article>
              <aside>
                <Toc items={toc} />
              </aside>
            </div>

            <section className="block" aria-labelledby="more-title">
              <h2 id="more-title">Read next</h2>
              <ul className="jobs posts">
                {more.map(({ label, post }) =>
                  post ? (
                    <li key={label}>
                      <p className="when">{label}</p>
                      <div>
                        <h3>
                          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                        </h3>
                        <p className="org">{post.description}</p>
                      </div>
                    </li>
                  ) : null,
                )}
              </ul>
              <ShareBar title={meta.title} path={`/blog/${meta.slug}`} />
            </section>
          </div>
        </main>
      </PlainSheet>
    </div>
  );
}
