import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Pre } from "./pre";
import { TokenFamily } from "./token-family";

function A({ href = "", ...rest }: ComponentProps<"a">) {
  if (href.startsWith("/") || href.startsWith("#")) return <Link href={href} {...rest} />;
  return <a href={href} target="_blank" rel="noreferrer" {...rest} />;
}

const LABELS = { note: "Note", warn: "Careful", signal: "Worth knowing" };

// <Callout type="signal" title="The trick">...</Callout>
export function Callout({
  type = "note",
  title,
  children,
}: {
  type?: keyof typeof LABELS;
  title?: string;
  children: ReactNode;
}) {
  return (
    <aside className="callout">
      <p className="callout-title">{title ?? LABELS[type]}</p>
      {children}
    </aside>
  );
}

// <Figure src="/blog/x.svg" alt="..." caption="..." />
export function Figure({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <figure>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" />
      {caption ? <figcaption className="post-facts">{caption}</figcaption> : null}
    </figure>
  );
}

// scrolls sideways on a phone instead of squeezing its columns
function Table(props: ComponentProps<"table">) {
  return (
    <div className="table">
      <table {...props} />
    </div>
  );
}

export const mdxComponents = {
  a: A,
  pre: Pre,
  table: Table,
  Callout,
  Figure,
  TokenFamily,
};
