import { site } from "@/data/site";
import { fmtDate, getAllPosts } from "@/lib/posts";
import { ogImage, ogSize } from "@/lib/og";

export const alt = "Blog post";
export const size = ogSize;
export const contentType = "image/png";

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = (await getAllPosts()).find((p) => p.slug === slug);
  return ogImage({
    eyebrow: "writing",
    title: post?.title ?? "Writing",
    footer: post ? `${site.fullName} · ${fmtDate(post.date)} · ${post.minutes} min read` : site.fullName,
  });
}

export const dynamic = "force-static";
