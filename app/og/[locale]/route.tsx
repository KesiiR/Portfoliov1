import { ogImage } from "@/lib/og";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "sv" }];
}

/** Open Graph image for the static pages, one per language. */
export async function GET(_request: Request, { params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return locale === "sv"
    ? ogImage({ kicker: "Fullstack-utvecklare / Mjukvaruutvecklare", title: "Rebin Youssef", footer: "www.rebinyoussef.se/sv" })
    : ogImage({ kicker: "Full-stack developer / Software developer", title: "Rebin Youssef", footer: "www.rebinyoussef.se" });
}
