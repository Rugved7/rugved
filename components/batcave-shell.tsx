import { Background } from "@/components/background";
import { Batmobile } from "@/components/batmobile";
import { CommandPalette } from "@/components/command-palette";
import { EasterEggs } from "@/components/easter-eggs";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { SignalMode } from "@/components/signal-mode";
import { projects, site } from "@/data/site";
import { getAllPosts } from "@/lib/posts";

// The previous dark design, kept for the pages that haven't been redesigned yet.
// Delete this (and what it imports) once the last of them moves over.
export async function BatcaveShell({ children }: { children: React.ReactNode }) {
  const posts = await getAllPosts();

  return (
    <div className="isolate flex min-h-svh flex-col bg-page text-soft [color-scheme:dark]">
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
    </div>
  );
}
