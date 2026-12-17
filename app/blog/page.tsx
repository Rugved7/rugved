import type { Metadata } from "next";
import { BlogIndex } from "@/components/blog/blog-index";
import { pixel } from "@/components/home/fonts";
import { SiteNav } from "@/components/home/site-nav";
import { PlainSheet } from "@/components/home/snap-blocks";
import { getAllPosts } from "@/lib/posts";
import "@/components/home/home.css";
import "@/components/blog/blog.css";

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes on how backend systems behave under load, during deploys and under attack.",
};

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <div className={`paper ${pixel.variable}`}>
      <SiteNav />
      <PlainSheet>
        <main id="main" className="sheet">
          <div className="column">
            <div className="block writing">
              <header>
                <h1>Writing</h1>
                <p className="big">
                  Notes on how backend systems behave: under load, during deploys, and when someone is trying to break
                  in.
                </p>
                <p className="links">
                  <a href="/rss.xml">RSS</a>
                </p>
              </header>
              <BlogIndex posts={posts} />
            </div>
          </div>
        </main>
      </PlainSheet>
    </div>
  );
}
