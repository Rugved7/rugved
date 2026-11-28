import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Background } from "@/components/background";
import { Batmobile } from "@/components/batmobile";
import { CommandPalette } from "@/components/command-palette";
import { EasterEggs } from "@/components/easter-eggs";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { SignalMode } from "@/components/signal-mode";
import { projects, site } from "@/data/site";
import { getAllPosts } from "@/lib/posts";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.fullName} — ${site.role}`, template: `%s · ${site.fullName}` },
  description: site.pitch,
  authors: [{ name: site.fullName, url: site.url }],
  openGraph: { type: "website", siteName: site.fullName, locale: "en_US" },
  twitter: { card: "summary_large_image", creator: "@Rugved_03" },
  alternates: { types: { "application/rss+xml": [{ url: "/rss.xml", title: `${site.fullName} — Writing` }] } },
};

export const viewport: Viewport = { themeColor: "#0a0a0b", colorScheme: "dark" };

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const posts = await getAllPosts();

  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-chalk focus:px-4 focus:py-2 focus:text-sm focus:text-page"
        >
          Skip to content
        </a>
        <Background />
        <Header />
        <main id="main" className="relative mx-auto w-full max-w-frame flex-1 px-5 pt-14 sm:px-8">
          {children}
        </main>
        <Footer />

        <CommandPalette
          posts={posts.map((p) => ({ slug: p.slug, title: p.title }))}
          projects={projects.map((p) => ({ slug: p.slug, title: p.title }))}
          links={site.links}
        />
        <SignalMode email={site.links.email} />
        <EasterEggs email={site.links.email} />
        <Batmobile sound={site.batmobileSound || undefined} />
      </body>
    </html>
  );
}
