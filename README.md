# rugved.pages.dev

The personal site of Rugved Agasti, live at **[rugved.pages.dev](https://rugved.pages.dev)**.

Rugved is a software developer in Bengaluru. The site covers products, projects, work and writing.

It's drawn on a ruled sheet with pixel art, dark by default with a light theme, and ends in a small running game.

**Built with** Next.js 16 (App Router, static export), React 19, TypeScript, Tailwind CSS v4 and MDX. No UI or animation libraries.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # type-checks and writes the static site to out/
npm start       # serves out/ locally
npm run lint
```

## Where things live

| What | Where |
| --- | --- |
| Name, links, projects | `data/site.ts` |
| Products | `data/products.ts` |
| Bio, work history, tools, achievements | `data/about.ts` |
| Blog posts | `content/blog/*.mdx` |
| Résumé | `public/Rugved_Agasti_Resume.pdf` |
| Résumé preview on the About page | `public/me/resume-preview.png` |
| Pixel portrait, dark and light | `public/me/dark.png`, `public/me/light.png` |
| Home, About and the game | `components/home/` |
| Writing | `components/blog/`, `components/mdx/` |
| Colours and layout | `components/home/home.css`, `components/blog/blog.css` |

## A few details

- The opening is driven by scroll position, through CSS variables set in `components/home/scroll-stage.tsx`.
- Pixel art is written as rows of characters and drawn as SVG (`components/home/pixel-art.tsx`).
- The terminal on the home page works. Try `help`, `ls` or `open tabdepot`.
- The game is a plain canvas with a fixed time step, and it pauses when it's off screen.
- With reduced motion turned on, nothing slides and the game waits for you to start it.

## Writing a post

Create `content/blog/my-post.mdx`:

````mdx
---
title: "My post"
description: "One line that says what it's about."
date: 2026-12-01
tags: [backend, go]
draft: true # optional: hidden in production
---

## A heading

<Callout title="Key point">Something worth remembering.</Callout>

```go title="main.go" {3}
// a file name on top, and line 3 highlighted
```
````

## Deploy

The site is a static export on Cloudflare Pages. `.github/workflows/deploy.yml` builds and publishes it on every push to `main`, and once a day so the GitHub contribution graph stays current. It needs two repository secrets: `CLOUDFLARE_API_TOKEN` (with the *Cloudflare Pages: Edit* permission) and `CLOUDFLARE_ACCOUNT_ID`.

To publish by hand:

```bash
NEXT_PUBLIC_SITE_URL=https://rugved.pages.dev npm run build
npx wrangler pages deploy out --project-name rugved --branch main
```

If GitHub's contribution data can't be reached during a build, `data/github-snapshot.json` is used instead.
