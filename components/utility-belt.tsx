import Link from "next/link";
import { loadout } from "@/data/site";
import { BatMark } from "./bat-mark";

// Skills as a utility belt: a strap with a bat buckle, pouches hanging off it.
export function UtilityBelt({ index }: { index: string }) {
  return (
    <section aria-label="Skills">
      <div className="mb-5 flex items-center gap-3 font-mono text-[0.75rem]">
        <span className="text-accent">{index}</span>
        <h2 className="text-chalk">utility belt</h2>
        <span className="h-px flex-1 bg-hair" />
        <span className="hidden text-vengeance/70 italic sm:inline" title="The Batman (2022)">
          &ldquo;I&apos;m vengeance.&rdquo;
        </span>
        <Link href="/about" className="group text-ash transition-colors hover:text-chalk">
          full arsenal <span className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
        </Link>
      </div>

      <div className="relative lg:pt-[11px]">
        {/* strap */}
        <div aria-hidden className="absolute inset-x-0 top-0 hidden h-[11px] rounded-full border border-hair-strong bg-gradient-to-b from-lift to-raised lg:block">
          <div className="absolute inset-x-3 top-1/2 border-t border-dashed border-white/10" />
        </div>
        {/* buckle */}
        <div
          aria-hidden
          className="absolute left-1/2 top-[-9px] z-10 hidden -translate-x-1/2 rounded-md border border-accent/50 bg-page px-2.5 py-1 shadow-[0_0_18px_-4px_rgb(var(--accent)/0.6)] lg:block"
        >
          <BatMark className="h-3 w-6 text-accent" />
        </div>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:px-5">
          {loadout.map((p, i) => (
            <li
              key={p.pouch}
              className="group relative rounded-xl border border-hair bg-raised/40 px-4 pb-4 pt-3 transition-all max-sm:last:col-span-2 duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-raised/70 lg:rounded-t-none lg:border-t-0 lg:pt-4 lg:hover:translate-y-0.5"
            >
              {/* flap seam */}
              <span aria-hidden className="absolute inset-x-3 top-2 hidden border-t border-dashed border-hair-strong lg:block" />
              <p className="flex items-center justify-between font-mono text-[0.65rem] text-smoke">
                <span className="transition-colors group-hover:text-accent">{p.pouch}</span>
                <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>
              </p>
              <ul className="mt-2.5 space-y-1 text-[0.88rem]">
                {p.items.map((item) => (
                  <li key={item} className="text-ash transition-colors group-hover:text-chalk">
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
