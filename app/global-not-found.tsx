import type { Metadata } from "next";
import "./globals.css";
import { SiteShell } from "@/components/layout/site-shell";
import { NotFoundView } from "@/components/views/views";

export const metadata: Metadata = {
  title: "Page not found · Rebin Youssef",
  robots: { index: false },
};

/** 404 for URLs outside both locale trees. Swedish paths get the Swedish page. */
export default function GlobalNotFound() {
  return (
    <SiteShell locale="en">
      <NotFoundView locale="en" />
    </SiteShell>
  );
}
