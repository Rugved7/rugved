import type { Metadata } from "next";
import Link from "next/link";
import { pixel } from "@/components/home/fonts";
import { Runner } from "@/components/home/runner";
import { SiteNav } from "@/components/home/site-nav";
import { PlainSheet } from "@/components/home/snap-blocks";
import "@/components/home/home.css";
import "@/components/blog/blog.css";

export const metadata: Metadata = { title: "Page not found" };

// A missing page is where the dinosaur lives, so here it's the runner.
export default function NotFound() {
  return (
    <div className={`paper lost ${pixel.variable}`}>
      <SiteNav />
      <PlainSheet>
        <main id="main">
          <header>
            <h1>404</h1>
            <p>There&rsquo;s no page at this address.</p>
            <p className="links">
              <Link href="/">Go home</Link>
              <Link href="/blog">Read something</Link>
            </p>
          </header>
          <Runner />
        </main>
      </PlainSheet>
    </div>
  );
}
