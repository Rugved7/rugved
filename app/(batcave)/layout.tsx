import type { Viewport } from "next";
import { BatcaveShell } from "@/components/batcave-shell";

export const viewport: Viewport = { themeColor: "#0a0a0b", colorScheme: "dark" };

export default function BatcaveLayout({ children }: { children: React.ReactNode }) {
  return <BatcaveShell>{children}</BatcaveShell>;
}
