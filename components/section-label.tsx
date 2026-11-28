import Link from "next/link";

// "01 selected work ─────────── all →"
export function SectionLabel({
  index,
  label,
  href,
  linkLabel,
}: {
  index: string;
  label: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="mb-5 flex items-center gap-3 font-mono text-[0.75rem]">
      <span className="text-accent">{index}</span>
      <h2 className="text-chalk">{label}</h2>
      <span className="h-px flex-1 bg-hair" />
      {href ? (
        <Link href={href} className="group text-ash transition-colors hover:text-chalk">
          {linkLabel ?? "all"}{" "}
          <span className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
        </Link>
      ) : null}
    </div>
  );
}
