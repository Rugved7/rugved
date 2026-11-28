import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { BatMark } from "../bat-mark";
import { Pre } from "./pre";

function A({ href = "", ...rest }: ComponentProps<"a">) {
  if (href.startsWith("/") || href.startsWith("#")) return <Link href={href} {...rest} />;
  return <a href={href} target="_blank" rel="noreferrer" {...rest} />;
}

const tones = {
  note: { label: "note", cls: "border-hair-strong", icon: "i" },
  warn: { label: "careful", cls: "border-red-400/40", icon: "!" },
  signal: { label: "bat-signal", cls: "border-accent/50", icon: null },
} as const;

// <Callout type="signal" title="The trick">...</Callout>
export function Callout({
  type = "note",
  title,
  children,
}: {
  type?: keyof typeof tones;
  title?: string;
  children: ReactNode;
}) {
  const t = tones[type];
  return (
    <aside className={`callout my-7 rounded-xl border-l-2 bg-raised/70 px-5 py-4 ${t.cls}`}>
      <p className="mb-1.5 flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-wider text-ash">
        {t.icon ? (
          <span className="grid h-4 w-4 place-items-center rounded-full border border-hair-strong text-[0.6rem]">{t.icon}</span>
        ) : (
          <BatMark className="h-2.5 w-5 text-accent" />
        )}
        {title ?? t.label}
      </p>
      <div className="text-[0.95rem] [&>p]:my-0">{children}</div>
    </aside>
  );
}

// <Figure src="/blog/x.svg" alt="..." caption="..." />
export function Figure({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <figure className="my-8">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="w-full rounded-xl border border-hair" loading="lazy" />
      {caption ? <figcaption className="mt-2.5 text-center font-mono text-[0.72rem] text-smoke">{caption}</figcaption> : null}
    </figure>
  );
}

export const mdxComponents = {
  a: A,
  pre: Pre,
  Callout,
  Figure,
};
