import { site } from "@/data/site";
import { ogImage, ogSize } from "@/lib/og";

export const alt = `${site.fullName} — ${site.role}`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    eyebrow: site.eyebrow,
    title: `${site.fullName}. ${site.role}.`,
    footer: "gateways · real-time services · developer tools",
  });
}

export const dynamic = "force-static";
