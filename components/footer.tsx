import { site } from "@/data/site";
import { BatMark } from "./bat-mark";
import { SignalButton } from "./signal-button";

export function Footer() {
  const links = [
    { label: "github", href: site.links.github },
    { label: "linkedin", href: site.links.linkedin },
    { label: "x", href: site.links.x },
    { label: "email", href: site.links.email },
    { label: "rss", href: "/rss.xml" },
  ];
  return (
    <footer className="relative mx-auto mt-auto w-full max-w-frame px-5 sm:px-8">
      <div className="relative border-t border-hair">
        <span className="cross left-0 top-0 max-sm:hidden" />
        <span className="cross left-full top-0 max-sm:hidden" />
        <div className="flex flex-col gap-3 py-8 font-mono text-[0.75rem] text-smoke sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5">
            <p className="flex items-center gap-2">
              <BatMark className="h-2.5 w-5 text-smoke" />
              <span>
                © {site.year} {site.name.toLowerCase()} · built in the batcave
              </span>
            </p>
            <p className="group cursor-default pl-7 text-[0.68rem] text-smoke/70" title="The Dark Knight (2008), more or less">
              a silent guardian. a watchful protector.{" "}
              <span className="transition-colors group-hover:text-accent">a software engineer.</span>
            </p>
          </div>
          <ul className="flex gap-4">
            {links.map((l) => (
              <li key={l.label}>
                {l.label === "email" ? (
                  <SignalButton className="transition-colors hover:text-accent">email</SignalButton>
                ) : (
                  <a
                    href={l.href}
                    target={l.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="transition-colors hover:text-accent"
                  >
                    {l.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
