import type { Metadata } from "next";
import { ProjectsView } from "@/components/projects/projects-view";
import { projects, site } from "@/data/site";

export const metadata: Metadata = {
  title: "Projects",
  description: "Gateways, real-time platforms and developer tools, built mostly in Go.",
};

export default function ProjectsPage() {
  const langs = [...new Set(projects.map((p) => p.lang))];
  const live = projects.filter((p) => p.status === "live").length;

  return (
    <div className="pb-20 pt-20 sm:pt-28">
      <header className="max-w-[40rem]">
        <p className="rise font-mono text-[0.75rem] text-accent">the utility belt</p>
        <h1
          className="rise mt-3 text-3xl font-semibold tracking-[-0.03em] text-chalk sm:text-5xl"
          style={{ "--i": 1 } as React.CSSProperties}
        >
          Projects<span className="text-accent">.</span>
        </h1>
        <p className="rise mt-4 leading-relaxed text-ash" style={{ "--i": 2 } as React.CSSProperties}>
          Things I&apos;ve built to understand how systems really work: tools people install, services that sit in the
          request path, and experiments that taught me where things break.
        </p>
        <div
          className="rise mt-6 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[0.75rem] text-smoke"
          style={{ "--i": 3 } as React.CSSProperties}
        >
          <span>
            projects <span className="text-soft">{projects.length}</span>
          </span>
          <span>
            live <span className="text-soft">{live}</span>
          </span>
          <span>
            languages <span className="text-soft">{langs.join(", ")}</span>
          </span>
          <a href={site.links.github} target="_blank" rel="noreferrer" className="transition-colors hover:text-accent">
            github <span className="text-soft">@{site.handle}</span> ↗
          </a>
        </div>
      </header>

      <div className="rise relative mt-12 border-t border-hair pt-10" style={{ "--i": 4 } as React.CSSProperties}>
        <span className="cross left-0 top-0 max-sm:hidden" />
        <span className="cross left-full top-0 max-sm:hidden" />
        <ProjectsView projects={projects} />
      </div>
    </div>
  );
}
