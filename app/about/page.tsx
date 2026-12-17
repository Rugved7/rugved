import type { Metadata } from "next";
import { About } from "@/components/home/about";

export const metadata: Metadata = {
  title: "About",
  description:
    "A software developer in Bengaluru who builds backend systems at work and ships indie products after hours.",
};

export default function Page() {
  return (
    <main id="main">
      <About />
    </main>
  );
}
