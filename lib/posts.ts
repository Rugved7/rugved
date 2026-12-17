import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import GithubSlugger from "github-slugger";
import { compile } from "@mdx-js/mdx";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import { cacheLife } from "next/cache";

const DIR = path.join(process.cwd(), "content", "blog");
const WPM = 230;

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string; // YYYY-MM-DD
  tags: string[];
  words: number;
  minutes: number;
};

export type TocItem = { id: string; text: string; depth: 2 | 3 };

type Frontmatter = { title: string; description?: string; date: string | Date; tags?: string[]; draft?: boolean };

function toISO(d: string | Date) {
  return d instanceof Date ? d.toISOString().slice(0, 10) : String(d).slice(0, 10);
}

function stripCode(md: string) {
  return md.replace(/```[\s\S]*?```/g, "");
}

function countWords(md: string) {
  return stripCode(md)
    .replace(/<[^>]+>/g, " ")
    .replace(/[#>*_`[\]()|-]/g, " ")
    .split(/\s+/)
    .filter(Boolean).length;
}

function readSource(slug: string) {
  const file = path.join(DIR, `${slug}.mdx`);
  if (!/^[a-z0-9-]+$/.test(slug) || !fs.existsSync(file)) return null;
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  const fm = data as Frontmatter;
  if (fm.draft && process.env.NODE_ENV === "production") return null;
  const words = countWords(content);
  const meta: PostMeta = {
    slug,
    title: fm.title,
    description: fm.description ?? "",
    date: toISO(fm.date),
    tags: fm.tags ?? [],
    words,
    minutes: Math.max(1, Math.round(words / WPM)),
  };
  return { meta, content };
}

/** All published posts, newest first. */
export async function getAllPosts(): Promise<PostMeta[]> {
  "use cache";
  cacheLife("max");
  if (!fs.existsSync(DIR)) return [];
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => readSource(f.replace(/\.mdx$/, ""))?.meta)
    .filter((m): m is PostMeta => Boolean(m))
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** Headings (h2/h3) for the table of contents — same slugs rehype-slug generates. */
function extractToc(md: string): TocItem[] {
  const slugger = new GithubSlugger();
  const toc: TocItem[] = [];
  for (const line of stripCode(md).split("\n")) {
    const m = /^(#{2,3})\s+(.+?)\s*#*$/.exec(line);
    if (!m) continue;
    const text = m[2].replace(/[`*_]/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
    toc.push({ id: slugger.slug(text), text, depth: m[1].length as 2 | 3 });
  }
  return toc;
}

type HNode = { type: string; tagName?: string; value?: string; properties?: Record<string, unknown>; children?: HNode[] };

/** Moves rehype-pretty-code's <figcaption> title into the <pre data-title> so the code block chrome can show it. */
function rehypeCodeTitles() {
  const has = (n: HNode, attr: string) => Boolean(n.properties && attr in n.properties);
  const text = (n: HNode): string => (n.value ?? "") + (n.children ?? []).map(text).join("");
  const walk = (node: HNode) => {
    if (node.tagName === "figure" && has(node, "data-rehype-pretty-code-figure") && node.children) {
      const cap = node.children.find((c) => c.tagName === "figcaption" && has(c, "data-rehype-pretty-code-title"));
      const pre = node.children.find((c) => c.tagName === "pre");
      if (cap && pre) {
        pre.properties = { ...pre.properties, "data-title": text(cap) };
        node.children = node.children.filter((c) => c !== cap);
      }
    }
    node.children?.forEach(walk);
  };
  return (tree: HNode) => walk(tree);
}

// The site has no colours, so code is told apart by weight and lightness instead.
const INK = {
  name: "ink",
  type: "dark" as const,
  colors: { "editor.foreground": "#c9c9c4", "editor.background": "#1b1b1d" },
  tokenColors: [
    { scope: ["comment", "punctuation.definition.comment"], settings: { foreground: "#8c8c87", fontStyle: "italic" } },
    { scope: ["keyword", "storage", "keyword.other"], settings: { foreground: "#ffffff", fontStyle: "bold" } },
    { scope: ["keyword.operator", "punctuation"], settings: { foreground: "#a6a6a1", fontStyle: "" } },
    { scope: ["entity.name.function", "support.function", "entity.name.type"], settings: { foreground: "#f2f2ef" } },
    { scope: ["string", "constant.numeric", "constant.language"], settings: { foreground: "#a9a9a3" } },
  ],
};

/** Compiled post (serializable: MDX is compiled to a function-body string). */
export async function getPost(slug: string) {
  "use cache";
  cacheLife("max");
  const src = readSource(slug);
  if (!src) return null;

  const file = await compile(src.content, {
    outputFormat: "function-body",
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeSlug,
      [rehypeAutolinkHeadings, { behavior: "append", properties: { className: ["anchor"], ariaHidden: true, tabIndex: -1 }, content: { type: "text", value: "#" } }],
      [rehypePrettyCode, { theme: INK, keepBackground: false, defaultLang: "plaintext" }],
      rehypeCodeTitles,
    ],
  });

  const all = await getAllPosts();
  const i = all.findIndex((p) => p.slug === slug);

  return {
    meta: src.meta,
    code: String(file),
    toc: extractToc(src.content),
    newer: i > 0 ? all[i - 1] : null,
    older: i >= 0 && i < all.length - 1 ? all[i + 1] : null,
  };
}

export { fmtDate } from "./dates";
