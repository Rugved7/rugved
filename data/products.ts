// Things I build for people to use, as opposed to projects built to learn. Shown first on the home page.
import { projects, type ProjectLink } from "./site";

export type Product = {
  slug: string;
  title: string;
  blurb: string;
  /** the same thing in a few words, for lists */
  short: string;
  /** where it stands, in plain words */
  status: string;
  stack: string[];
  /** empty until there is something public to open */
  links: ProjectLink[];
  install?: string;
  demo?: { video: string; poster: string; label: string };
};

const termai = projects.find((p) => p.slug === "termai")!;

export const products: Product[] = [
  {
    slug: "tabdepot",
    title: "TabDepot",
    blurb:
      "Too many tabs open? TabDepot lays every one out as a big card you can read. Press Alt+Q, type two letters, hit Enter, and you're there. Works in Chrome, Brave and Edge, and nothing leaves your browser.",
    short: "See every open tab as a big card",
    status: "Launching first week of January 2027", // change this and add the store link on launch day
    stack: ["TypeScript", "Chrome extension"],
    links: [{ label: "website", href: "https://tabdepot.pages.dev/" }],
    demo: {
      video: "/products/tabdepot-demo.mp4",
      poster: "/products/tabdepot-demo.jpg",
      label: "Play the 10-second TabDepot demo",
    },
  },
  {
    slug: "termai",
    title: termai.title,
    blurb: termai.blurb,
    short: "AI chat in your terminal",
    status: "Out now, v1.0",
    stack: termai.stack,
    links: termai.links,
    install: termai.install,
  },
  {
    slug: "dynamic-island",
    title: "Dynamic Island for Hyprland",
    blurb:
      "One pill at the top of a Linux desktop that grows to show music, alerts, battery and who's using the camera or mic.",
    short: "Music, alerts and battery in one pill, on Linux",
    status: "Built, and on my own laptop every day",
    stack: ["QML", "Quickshell", "Hyprland"],
    links: [],
  },
  {
    slug: "paisa",
    title: "paisa",
    blurb: "A personal-finance copilot, with the backend written in Go.",
    short: "A personal-finance copilot",
    status: "In development",
    stack: ["Go"],
    links: [],
  },
];
