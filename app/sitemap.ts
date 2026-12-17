import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { getAllPosts } from "@/lib/posts";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts();
  const latest = posts[0]?.date;
  return [
    { url: site.url, lastModified: latest, priority: 1 },
    { url: `${site.url}/projects`, priority: 0.9 },
    { url: `${site.url}/blog`, lastModified: latest, priority: 0.9 },
    { url: `${site.url}/about`, priority: 0.8 },
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.date, priority: 0.7 })),
  ];
}

export const dynamic = "force-static";
