import { otherLocale, type Locale } from "@/lib/i18n";
import { cvFiles } from "@/lib/content/profile";
import { ui } from "@/lib/content/ui";

/** The CV for a page language; falls back to the other language only if its own PDF is missing. */
export function cvFor(locale: Locale): { href: string; lang: Locale } | null {
  const own = cvFiles[locale];
  if (own) return { href: own, lang: locale };
  const other = otherLocale(locale);
  const fallback = cvFiles[other];
  return fallback ? { href: fallback, lang: other } : null;
}

/**
 * Native download link for the CV. No viewer, no prefetch: the PDF is only
 * fetched when someone clicks. Renders nothing until a PDF is configured.
 */
export function CvLink({
  locale,
  className,
  short = false,
  forLang,
}: {
  locale: Locale;
  className?: string;
  short?: boolean;
  /** Link a specific language's PDF instead of the page language's. */
  forLang?: Locale;
}) {
  const cv = forLang ? (cvFiles[forLang] ? { href: cvFiles[forLang]!, lang: forLang } : null) : cvFor(locale);
  if (!cv) return null;
  const label = forLang ? (forLang === "en" ? ui.cv.english[locale] : ui.cv.swedish[locale]) : short ? ui.cv.short[locale] : ui.cv.header[locale];
  return (
    <a
      href={cv.href}
      download
      type="application/pdf"
      hrefLang={cv.lang}
      lang={forLang && forLang !== locale ? forLang : undefined}
      data-cv={cv.lang}
      className={className}
    >
      {label}
      {forLang ? null : <span className="sr-only"> {ui.cv.pdf[cv.lang]}</span>}
    </a>
  );
}
