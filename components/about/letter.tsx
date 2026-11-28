import { Instrument_Serif } from "next/font/google";
import { BatMark } from "../bat-mark";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"] });

// A nod to The Dark Knight (Rachel's letter, never delivered) and The Batman ("I'm vengeance.").
export function Letter() {
  return (
    <figure className="group relative mx-auto max-w-[40rem] rotate-[-0.6deg] transition-transform duration-500 ease-out hover:rotate-0">
      <div
        className="relative overflow-hidden rounded-sm border border-hair-strong px-7 pb-8 pt-10 shadow-[0_30px_60px_-30px_rgb(0_0_0/0.9)] sm:px-10"
        style={{
          background:
            "linear-gradient(180deg, rgb(255 255 255 / 0.035), transparent 30%), repeating-linear-gradient(180deg, transparent 0 31px, rgb(255 255 255 / 0.035) 31px 32px), rgb(18 18 20)",
        }}
      >
        {/* grain */}
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-overlay" style={{ backgroundImage: "var(--grain)" }} />

        <blockquote className={`${serif.className} relative text-[1.3rem] leading-8 text-soft`}>
          <p className="text-chalk">Dear Bruce,</p>
          <p className="mt-4 italic">
            I don&apos;t have a cave, a butler or a billion dollars. But I think we&apos;d agree on how the real work gets
            done: quietly, at night, where nobody&apos;s watching. In the logs. In the queue between two services. In
            the system that keeps the city running because someone made sure it would.
          </p>
          <p className="mt-4 italic">
            Someone once told you it&apos;s not who you are underneath, but what you do that defines you. I took that
            personally. So I build.
          </p>
          <p className="mt-6 text-chalk">— R.</p>
          <p className="mt-6 text-[1.05rem] italic text-ash">
            P.S. To every flaky test, every 3am page and every bug that thinks it can hide in production:{" "}
            <span className="not-italic text-vengeance">I&apos;m vengeance.</span>
          </p>
        </blockquote>
      </div>

      {/* wax seal */}
      <div
        aria-hidden
        className="absolute -right-3 -top-5 grid h-14 w-14 rotate-12 place-items-center rounded-full transition-transform duration-500 group-hover:rotate-0 sm:-right-5"
        style={{
          background: "radial-gradient(circle at 35% 30%, rgb(226 92 80), rgb(150 36 30) 60%, rgb(110 24 20))",
          boxShadow: "0 6px 14px -4px rgb(0 0 0 / 0.8), inset 0 -2px 4px rgb(0 0 0 / 0.35), inset 0 2px 3px rgb(255 255 255 / 0.18)",
        }}
      >
        <BatMark className="h-4 w-8 text-[#3a0d0a] opacity-90" />
      </div>
    </figure>
  );
}
