import type { ProjectLink } from "@/data/site";

const LABELS: Record<string, string> = {
  live: "Live site",
  website: "Website",
  source: "GitHub",
  releases: "GitHub releases",
  docs: "Docs",
};

export function Links({ links, of }: { links: ProjectLink[]; of: string }) {
  if (!links.length) return null;
  return (
    <p className="links">
      {links.map((l) => (
        <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
          {LABELS[l.label] ?? l.label}
          <span className="sr-only"> for {of}</span>
        </a>
      ))}
    </p>
  );
}
