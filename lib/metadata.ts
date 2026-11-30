import type { Metadata } from "next";
import { localePath, ogLocale, type Locale } from "@/lib/i18n";
import { absoluteUrl, site } from "@/lib/site";

/**
 * Per-page metadata with a self-referencing canonical on the www host and
 * hreflang alternates (en, sv, x-default → en).
 */
export function pageMetadata({
  locale,
  path,
  title,
  description,
  absoluteTitle = false,
  type = "website",
  image,
}: {
  locale: Locale;
  /** English path, e.g. "/projects/practify". */
  path: string;
  title: string;
  description: string;
  absoluteTitle?: boolean;
  type?: "website" | "article";
  /** Absolute OG image URL; omit when the route has its own opengraph-image file. */
  image?: string;
}): Metadata {
  const images = image ? [{ url: image, width: 1200, height: 630, alt: title }] : undefined;
  const url = absoluteUrl(localePath(locale, path));
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      languages: {
        en: absoluteUrl(localePath("en", path)),
        sv: absoluteUrl(localePath("sv", path)),
        "x-default": absoluteUrl(localePath("en", path)),
      },
    },
    openGraph: {
      type,
      url,
      siteName: site.name,
      title,
      description,
      locale: ogLocale[locale],
      alternateLocale: [ogLocale[locale === "en" ? "sv" : "en"]],
      ...(images ? { images } : {}),
    },
    twitter: { card: "summary_large_image", title, description, ...(images ? { images } : {}) },
  };
}

export const baseMetadata: Metadata = {
  metadataBase: new URL(site.url),
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};
