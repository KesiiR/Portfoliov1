/**
 * Minimal, dependency-free localisation.
 *
 * English lives at the existing URLs; Swedish lives under /sv. Each locale
 * has its own root layout (route groups), so <html lang> is always correct
 * and every page is statically generated.
 */
export const locales = ["en", "sv"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** A value written in both languages. */
export type L<T = string> = { en: T; sv: T };

export function tr<T>(value: L<T>, locale: Locale): T {
  return value[locale];
}

/** Locale-aware internal path. `path` is always the English path. */
export function localePath(locale: Locale, path = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (locale === "en") return clean;
  return clean === "/" ? "/sv" : `/sv${clean}`;
}

/** Inverse of localePath: strip the /sv prefix. */
export function basePath(pathname: string): string {
  if (pathname === "/sv") return "/";
  if (pathname.startsWith("/sv/")) return pathname.slice(3);
  return pathname || "/";
}

export function otherLocale(locale: Locale): Locale {
  return locale === "en" ? "sv" : "en";
}

export const htmlLang: Record<Locale, string> = { en: "en", sv: "sv" };
export const ogLocale: Record<Locale, string> = { en: "en_GB", sv: "sv_SE" };
