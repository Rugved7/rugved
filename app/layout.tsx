import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.fullName} — ${site.role}`, template: `%s · ${site.fullName}` },
  description: site.pitch,
  authors: [{ name: site.fullName, url: site.url }],
  openGraph: { type: "website", siteName: site.fullName, locale: "en_US" },
  twitter: { card: "summary_large_image", creator: "@Rugved_03" },
  alternates: {
    types: { "application/rss+xml": [{ url: "/rss.xml", title: `${site.fullName} — Writing` }] },
  },
};

export const viewport: Viewport = { themeColor: "#101011" };

// dark unless you've chosen light before; runs before the first paint so the page never flashes
const THEME_SCRIPT = `try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-[#101011] focus:px-4 focus:py-2 focus:text-sm focus:text-[#ededea]"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
