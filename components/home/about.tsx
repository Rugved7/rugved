import Image from "next/image";
import { achievements, bio, offDuty } from "@/data/about";
import { products } from "@/data/products";
import { site } from "@/data/site";
import preview from "@/public/me/resume-preview.png";
import { pixel } from "./fonts";
import { Links } from "./links";
import { Portrait } from "./portrait";
import { Runner } from "./runner";
import { SiteNav } from "./site-nav";
import { PlainSheet } from "./snap-blocks";
import "./home.css";

const FILE_NAME = "Rugved_Agasti_Resume.pdf";

export function About() {
  return (
    <div className={`paper ${pixel.variable}`}>
      <SiteNav />
      <PlainSheet>
        <div className="sheet">
          <div className="column">
            <header className="block hello-again">
              <div>
                <h1>About me</h1>
                <p className="big">{bio[0]}</p>
                {bio.slice(1).map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="standing-me">
                <Portrait />
                <div className="ground" />
              </div>
            </header>

            <section className="block" aria-labelledby="indie-title">
              <h2 id="indie-title">Indie developer</h2>
              <div className="prose-block">
                <p className="big">
                  After hours I make my own products, and I take them the whole way: the code, the website,
                  the pricing and the launch.
                </p>
              </div>
              <ul className="jobs">
                {products.map((p) => (
                  <li key={p.slug}>
                    <p className="when">{p.status}</p>
                    <div>
                      <h3>{p.title}</h3>
                      <p className="org">{p.short}</p>
                      <Links links={p.links.slice(0, 1)} of={p.title} />
                    </div>
                  </li>
                ))}
              </ul>
              <p className="block-foot org">More on the way.</p>
            </section>

            <section className="block resume" id="resume" aria-labelledby="resume-title">
              <div>
                <h2 id="resume-title">Résumé</h2>
                <div className="prose-block">
                  <p>
                    One page, with the work in detail: what I did at Wipro and Openleaf, and what I used to do
                    it.
                  </p>
                  <p className="links">
                    <a href={site.links.resume} target="_blank" rel="noreferrer">
                      Open it
                    </a>
                    <a href={site.links.resume} download={FILE_NAME}>
                      Download the PDF
                    </a>
                  </p>
                </div>
              </div>
              <a
                href={site.links.resume}
                target="_blank"
                rel="noreferrer"
                tabIndex={-1}
                aria-hidden
                className="resume-page"
              >
                <Image src={preview} alt="" sizes="(max-width: 60rem) 90vw, 40rem" />
              </a>
            </section>

            <section className="block" aria-labelledby="also-title">
              <h2 id="also-title">Also</h2>
              <dl className="also">
                {achievements.map((a) => (
                  <div key={a.k}>
                    <dt>{a.k}</dt>
                    <dd>{a.v}</dd>
                  </div>
                ))}
                {offDuty
                  .filter((o) => o.k !== "hero")
                  .map((o) => (
                    <div key={o.k}>
                      <dt>{o.k}</dt>
                      <dd>{o.v}</dd>
                    </div>
                  ))}
              </dl>
            </section>
          </div>
        </div>
        <Runner />
      </PlainSheet>
    </div>
  );
}
