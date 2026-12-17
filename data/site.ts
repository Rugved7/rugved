// All personal content lives here. Edit this file, not the components.
// Anything marked TODO is a placeholder — replace with your real info.

const GH = "https://github.com/Rugved7";

// Where the site lives: used by RSS, the sitemap and link previews.
// On Cloudflare Pages, set NEXT_PUBLIC_SITE_URL to the full https address. Without it,
// Cloudflare's address for that one build is used. Vercel fills in its own.
const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined) ??
  process.env.CF_PAGES_URL ??
  "http://localhost:3000";

export const site = {
  name: "Rugved",
  fullName: "Rugved Agasti",
  handle: "Rugved7",
  role: "Software Engineer",
  // the hero flips between these
  roles: ["Software Engineer", "Backend Developer"],
  eyebrow: "backend · distributed systems · go",
  pitch:
    "I build the quiet machinery behind products: gateways, real-time services and developer tools, written mostly in Go and built to keep running when nobody's watching.",
  location: "Bengaluru, India",
  timezone: "Asia/Kolkata",
  year: 2026,
  url: SITE_URL,
  // Optional: path to your own Batmobile sound in /public (e.g. "/sounds/batmobile.mp3").
  // Empty = the engine is synthesized in the browser.
  batmobileSound: "/vengeance_batmobile.mp3",

  links: {
    email: "mailto:rugvedagasti7@gmail.com",
    github: GH,
    linkedin: "https://www.linkedin.com/in/rugved-agasti-09350121b/",
    x: "https://x.com/Rugved_03",
    leetcode: "https://leetcode.com/u/not_rugved/",
    medium: "https://medium.com/@rugvedagasti",
    resume: "/Rugved_Agasti_Resume.pdf",
  },

  // Short, concrete proof. Each line points at real work.
  proof: [
    { label: "now", text: "Project Engineer at Wipro, automating Cisco MDS switch validation on-site at Cisco.", href: "/about" },
    { label: "backend", text: "Built Go and Node.js services at Openleaf: DTDC, Zepto and Blinkit integrations.", href: "/about" },
    { label: "shipped", text: "TermAI v1.0: an AI client for your terminal, one Go binary across 6 platforms.", href: "https://termai-rouge.vercel.app/" },
  ],
} as const;

export const nav = [
  { label: "home", href: "/" },
  { label: "projects", href: "/projects" },
  { label: "writing", href: "/blog" },
  { label: "about", href: "/about" },
] as const;

export type ProjectLink = { label: string; href: string };

export type Project = {
  slug: string;
  title: string;
  /** what the repo is called, if different from the title */
  aka?: string;
  lang: string;
  kind: "released" | "infra" | "platform" | "service" | "concurrency" | "full-stack";
  status: "live" | "active" | "done";
  year: number;
  blurb: string;
  metric: string;
  highlights?: string[];
  stack: string[];
  links: ProjectLink[]; // first link is the primary one
  install?: string;
  featured?: boolean;
};

// Featured first (newest → oldest); the first 3 featured show on the home page.
export const projects: Project[] = [
  {
    slug: "termai",
    title: "TermAI",
    lang: "Go",
    kind: "released",
    status: "live",
    year: 2026,
    featured: true,
    blurb: "AI, right where you work: chat with local or cloud models from your terminal, with your files, command output and git diff as context.",
    metric: "v1.0.0 · 1 binary · 6 builds · 0 accounts",
    highlights: [
      "Pipe any command into a prompt: go test ./... | termai chat \"why?\"",
      "Runs models locally with Ollama, or Gemini with your own key in the OS keychain",
      "Attach files or a git diff with a preview first; refuses .env, keys and other secrets",
      "One-line installer that verifies SHA-256 checksums before anything runs",
    ],
    stack: ["Go", "Ollama", "Gemini API", "OS keychain", "Vercel"],
    links: [
      { label: "live", href: "https://termai-rouge.vercel.app/" },
      { label: "docs", href: "https://termai-rouge.vercel.app/docs" },
      { label: "releases", href: `${GH}/releases` },
    ],
    install: "curl -fsSL https://github.com/Rugved7/releases/releases/latest/download/install.sh | sh",
  },
  {
    slug: "gotham-gateway",
    title: "Gotham Gateway",
    aka: "API-Gateway",
    lang: "Go",
    kind: "infra",
    status: "active",
    year: 2026,
    featured: true,
    blurb: "A config-driven API gateway in Go: the single entry point that routes, authenticates, rate-limits and logs traffic before it reaches your services.",
    metric: "log → auth → rate-limit → route → proxy",
    highlights: [
      "Longest-prefix routing from a declarative YAML config; bad config fails fast at startup",
      "JWT validation and per-client token-bucket rate limiting as composable middleware",
      "Request IDs and structured logs on every hop, running behind NGINX for TLS",
    ],
    stack: ["Go", "net/http", "JWT", "NGINX", "Docker", "AWS"],
    links: [{ label: "source", href: `${GH}/API-Gateway` }],
  },
  {
    slug: "code-review",
    title: "Collaborative Code Review",
    aka: "collaborative-code-review",
    lang: "Go",
    kind: "platform",
    status: "active",
    year: 2026,
    featured: true,
    blurb: "Real-time code review for GitHub pull requests: live comments, presence and AI-powered analysis, built as Go microservices.",
    metric: "5 Go services · Redis pub/sub · WebSockets",
    highlights: [
      "Fetches PRs and diffs straight from GitHub, caches diffs in S3",
      "Live comments and presence fanned out across services over Redis pub/sub",
      "Code analysis jobs offloaded to AWS Lambda; JWT auth, rate limiting, XSS sanitization",
    ],
    stack: ["Go", "Gin", "PostgreSQL", "Redis", "WebSockets", "AWS S3", "Lambda", "Next.js"],
    links: [{ label: "source", href: `${GH}/collaborative-code-review` }],
  },

  // ── more from the lab ──
  {
    slug: "order-shipping-api",
    title: "Order Shipping API",
    lang: "Go",
    kind: "service",
    status: "done",
    year: 2026,
    blurb: "Shipping orders with multi-carrier support, concurrent rate comparison and async tracking updates.",
    metric: "fan-out rate quotes · async tracking poller",
    stack: ["Go", "goroutines", "REST"],
    links: [{ label: "source", href: `${GH}/Order-Shipping-API-server-in-Golang` }],
  },
  {
    slug: "authforge",
    title: "AuthForge",
    lang: "Go",
    kind: "service",
    status: "done",
    year: 2025,
    blurb: "A production-grade authentication and authorization service, built to drop into other projects.",
    metric: "authn + authz as a service",
    stack: ["Go", "JWT"],
    links: [{ label: "source", href: `${GH}/AuthForge` }],
  },
  {
    slug: "upi-payments",
    title: "UPI Payments",
    lang: "Java",
    kind: "full-stack",
    status: "done",
    year: 2026,
    blurb: "Peer-to-peer UPI-style payments: VPAs, wallets, UPI PIN and transaction limits, with a React Native app.",
    metric: "optimistic locking · async txn processing",
    stack: ["Spring Boot", "React Native", "JWT"],
    links: [{ label: "source", href: `${GH}/UPI-Payments-app` }],
  },
  {
    slug: "stocksimx",
    title: "StockSimX",
    lang: "Java",
    kind: "concurrency",
    status: "done",
    year: 2025,
    blurb: "A multithreaded stock exchange: concurrent trader threads feed per-symbol order books, matched by price-time priority with partial fills.",
    metric: "ConcurrentSkipListMap · fair ReentrantLocks · CompletableFuture",
    stack: ["Java 17", "concurrency", "Maven"],
    links: [{ label: "source", href: `${GH}/StockSimX-` }],
  },
  {
    slug: "url-shortener",
    title: "URL Shortener",
    lang: "Java",
    kind: "full-stack",
    status: "live",
    year: 2025,
    blurb: "Short links with user accounts and click analytics, backed by PostgreSQL.",
    metric: "JWT auth · click analytics",
    stack: ["Spring Boot", "Spring Security", "PostgreSQL", "React"],
    links: [
      { label: "live", href: "https://url-shortener-frontend-peach-sigma.vercel.app" },
      { label: "source", href: `${GH}/URL-shortener-backend` },
    ],
  },
];

// Home page "utility belt": the short list. The full arsenal lives on /about.
export const loadout: { pouch: string; items: string[] }[] = [
  { pouch: "languages", items: ["Go", "Python", "Java", "TypeScript"] },
  { pouch: "backend", items: ["Gin", "Node.js", "Spring Boot", "REST · webhooks"] },
  { pouch: "data", items: ["PostgreSQL", "Redis", "MongoDB", "Kafka"] },
  { pouch: "infra", items: ["Docker", "AWS", "NGINX", "Linux"] },
  { pouch: "testing", items: ["Pytest", "regression", "stress tests", "root cause"] },
];
