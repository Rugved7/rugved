import { bio, stack, timeline } from "@/data/about";
import { products } from "@/data/products";
import { projects, site, type Project } from "@/data/site";
import { Commits } from "./commits";
import { Copy, CopyEmail } from "./copy";
import { pixel } from "./fonts";
import { COIN, GATE, ISLAND, REVIEW, TERMINAL } from "./icons";
import { Links } from "./links";
import { PixelArt } from "./pixel-art";
import { Portrait } from "./portrait";
import { Products } from "./products";
import { ScrollStage } from "./scroll-stage";
import { Shell } from "./shell";
import { SiteNav } from "./site-nav";
import "./home.css";

const CLOUD = [
  "              +++++           ",
  "           +++     ++         ",
  "          +          +++      ",
  "     +++++              +     ",
  "   ++                    +++  ",
  "  +                         + ",
  "++++++++++  ++++++++++++++ +++",
];
const ARROW = ["  ###  ", "  ###  ", "#######", " ##### ", "  ###  ", "   #   "];
const ICONS: Record<string, string[]> = {
  termai: TERMINAL,
  "dynamic-island": ISLAND,
  paisa: COIN,
  "gotham-gateway": GATE,
  "code-review": REVIEW,
};

const ELSEWHERE = [
  { label: "GitHub", href: site.links.github },
  { label: "LinkedIn", href: site.links.linkedin },
  { label: "X", href: site.links.x },
  { label: "LeetCode", href: site.links.leetcode },
  { label: "Résumé", href: site.links.resume },
];

// The word is drawn twice, and each half of the block shows its own side of it.
function Word() {
  return (
    <p className="hello">
      {[..."Hello"].map((letter, i) => (
        <span key={i} style={{ "--i": i } as React.CSSProperties}>
          {letter}
        </span>
      ))}
      <i className="caret" />
    </p>
  );
}

/** What you'd type to get it. */
function getCommand(project: Project) {
  const repo = project.links.find((l) => l.label === "source");
  return repo ? `git clone ${repo.href}.git` : null;
}

export function Home() {
  const featured = projects.filter((p) => p.featured && !products.some((product) => product.slug === p.slug));

  return (
    <div className={`paper ${pixel.variable}`}>
      <SiteNav />
      <ScrollStage>
        <div className="stage stage-front">
          <div className="gap">
            <div className="scene">
              <PixelArt rows={CLOUD} className="cloud cloud-a" />
              <PixelArt rows={CLOUD} className="cloud cloud-b" />
              <Portrait />
              <div className="ground" />
              <h1 className="intro-name">
                Hi, I&rsquo;m Rugved.
              </h1>
              <p className="intro-role">
                Software developer. I build backend systems, mostly in Go.
              </p>
              <p className="where" aria-hidden>
                rugved:<span className="path">~</span>$ <i />
              </p>
            </div>
          </div>
          <div className="half half-left" aria-hidden>
            <Word />
          </div>
          <div className="half half-right" aria-hidden>
            <Word />
          </div>
        </div>

        <div className="page">
          <div className="opening" aria-hidden>
            <div className="stage stage-back">
              <div className="hint">
                <PixelArt rows={ARROW} className="hint-arrow" />
              </div>
            </div>
          </div>
          <div className="sheet">
            <div className="column">
              <section className="block lead">
                <p>{bio[0].replace(/^.*?Bengaluru\. /, "")}</p>
              </section>

              <Products icons={ICONS} />

              <section
                className="block"
                id="projects"
                data-path="~/projects"
                aria-labelledby="projects-title"
              >
                <h2 id="projects-title">Projects</h2>
                {featured.map((p) => {
                  const command = getCommand(p);
                  return (
                    <article key={p.slug} className="project">
                      <PixelArt rows={ICONS[p.slug] ?? TERMINAL} className="project-icon" />
                      <div>
                        <h3>
                          <a href={p.links[0].href} target="_blank" rel="noreferrer">
                            {p.title}
                          </a>
                        </h3>
                        <p>{p.blurb}</p>
                        <p className="made-with">{p.stack.join(", ")}</p>
                        {command ? (
                          <Copy text={command} className="command">
                            {command}
                          </Copy>
                        ) : null}
                        <Links links={p.links} of={p.title} />
                      </div>
                    </article>
                  );
                })}
                <h3 className="more-title">More on GitHub</h3>
                <ul className="more">
                  {projects
                    .filter((p) => !p.featured)
                    .map((p) => (
                      <li key={p.slug}>
                        <h4>
                          {p.title} <span>{p.lang}</span>
                        </h4>
                        <p>{p.blurb}</p>
                        <Links links={p.links} of={p.title} />
                      </li>
                    ))}
                </ul>
              </section>

              <section className="block" id="work" data-path="~/work" aria-labelledby="work-title">
                <h2 id="work-title">Work</h2>
                <ul className="jobs">
                  {timeline.map((job) => (
                    <li key={job.org}>
                      <p className="when">{job.when.replace(" — ", " – ")}</p>
                      <div>
                        <h3>{job.title}</h3>
                        <p className="org">
                          {job.org}
                          {job.where ? `, ${job.where.split(" · ")[0]}` : null}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
                <p className="links block-foot">
                  <a href={site.links.resume} target="_blank" rel="noreferrer">
                    Full résumé
                  </a>
                </p>
              </section>

              <section className="block" data-path="~/tools" aria-labelledby="tools-title">
                <h2 id="tools-title">Tools</h2>
                <dl className="tools">
                  {stack.slice(0, 4).map((group) => (
                    <div key={group.group}>
                      <dt>{group.group}</dt>
                      <dd>{group.items.join(", ")}</dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section className="block shell-block" data-path="~" aria-label="A small shell">
                <Shell />
              </section>

              <section className="block contact" data-path="~/contact" aria-labelledby="contact-title">
                <h2 id="contact-title">Say hello back</h2>
                <CopyEmail className="address">{site.links.email.replace("mailto:", "")}</CopyEmail>
                <ul className="elsewhere">
                  {ELSEWHERE.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} target="_blank" rel="noreferrer">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
          <Commits />
        </div>
      </ScrollStage>
    </div>
  );
}
