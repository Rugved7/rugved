# rugved-portfolio 🦇

Personal site and blog of Rugved Agasti. Dark, minimal, quietly Batman.

Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind CSS v4 · MDX · deployed on Vercel.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build (also type-checks)
npm run lint
```

## Where things live

| What | File |
| --- | --- |
| Name, links, hero, projects, utility belt | `data/site.ts` |
| About: bio, timeline, stack, achievements | `data/about.ts` |
| Blog posts | `content/blog/*.mdx` |
| Résumé | `public/Rugved_Agasti_Resume.pdf` |
| Batmobile sound | `public/vengeance_batmobile.mp3` (set `batmobileSound: ""` in `data/site.ts` to use the synthesized engine) |
| GitHub graph fallback | `data/github-snapshot.json` |
| Colors and fonts | `app/globals.css` |

## Writing a post

Create `content/blog/my-post.mdx`:

```mdx
---
title: "My post"
description: "One line that hooks the reader."
date: 2026-12-01
tags: [backend, go]
draft: true # optional: hidden in production
---

## A heading

<Callout type="signal" title="Key point">Bat-signal callout.</Callout>
```

Code blocks support titles and line highlights: ```` ```go title="main.go" {3} ````. Push to `main` and Vercel redeploys.

## Easter eggs

`⌘K` palette · "Light the signal" · Konami code or type `batman` · the navbar Batmobile · the 404 page · the browser console.

## Domain

The site URL comes from Vercel (`VERCEL_PROJECT_PRODUCTION_URL`), so RSS, the sitemap and social cards follow whatever production domain is set in Vercel. Override with `NEXT_PUBLIC_SITE_URL` if needed.
