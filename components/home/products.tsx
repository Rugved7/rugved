import { products } from "@/data/products";
import { Copy } from "./copy";
import { Demo } from "./demo";
import { Links } from "./links";
import { PixelArt } from "./pixel-art";

/** What I ship. The first one leads, with its demo; the rest follow in a list. */
export function Products({ icons }: { icons: Record<string, string[]> }) {
  const [lead, ...rest] = products;

  return (
    <section className="block" id="products" data-path="~/products" aria-labelledby="products-title">
      <h2 id="products-title">Products</h2>

      <article className="lead-product">
        {lead.demo ? <Demo {...lead.demo} /> : null}
        <p className="status">{lead.status}</p>
        <h3>
          <a href={lead.links[0].href} target="_blank" rel="noreferrer">
            {lead.title}
          </a>
        </h3>
        <p>{lead.blurb}</p>
        <Links links={lead.links} of={lead.title} />
      </article>

      {rest.map((p) => (
        <article key={p.slug} className="project">
          <PixelArt rows={icons[p.slug]} className="project-icon" />
          <div>
            <p className="status">{p.status}</p>
            <h3>
              {p.links.length ? (
                <a href={p.links[0].href} target="_blank" rel="noreferrer">
                  {p.title}
                </a>
              ) : (
                p.title
              )}
            </h3>
            <p>{p.blurb}</p>
            <p className="made-with">{p.stack.join(", ")}</p>
            {p.install ? (
              <Copy text={p.install} className="command">
                {p.install}
              </Copy>
            ) : null}
            <Links links={p.links} of={p.title} />
          </div>
        </article>
      ))}
      <p className="block-foot org">More on the way.</p>
    </section>
  );
}
