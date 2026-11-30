import type { Metadata, Viewport } from "next";
import "../../globals.css";
import { SiteShell } from "@/components/layout/site-shell";
import { baseMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...baseMetadata,
  title: { default: "Rebin Youssef — Fullstack-utvecklare", template: "%s · Rebin Youssef" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fdf8f6" },
    { media: "(prefers-color-scheme: dark)", color: "#141111" },
  ],
};

export default function SwedishRootLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell locale="sv">{children}</SiteShell>;
}
