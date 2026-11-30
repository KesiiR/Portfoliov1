import registry from "./generated/screenshots.json";
import type { L, Locale } from "@/lib/i18n";
import type { ShotRef } from "./types";

export type ShotKind = "desktop" | "mobile" | "plain" | "diagram";

export type Screenshot = {
  id: string;
  src: string;
  width: number;
  height: number;
  kind: ShotKind;
  alt: L;
  caption?: L;
  /** Text for the browser frame's address bar (never a private URL). */
  frameLabel?: string;
};

type RegistryEntry = Omit<Screenshot, "caption"> & { caption?: L };

const entries = registry as Record<string, RegistryEntry>;

/**
 * Resolve a screenshot reference. Returns undefined when the image has not
 * been captured — callers must then omit the slot entirely (no placeholders
 * may ship).
 */
export function shot(ref: ShotRef | undefined, locale: Locale = "en"): Screenshot | undefined {
  if (!ref) return undefined;
  // Locale-specific captures fall back to the other language's capture
  // (the UI language then simply differs from the page language).
  const ids = typeof ref.id === "string" ? [ref.id] : [ref.id[locale], ref.id[locale === "en" ? "sv" : "en"]];
  const entry = ids.map((id) => entries[id]).find(Boolean);
  if (!entry) return undefined;
  return { ...entry, caption: ref.caption ?? entry.caption };
}

export function shots(refs: (ShotRef | undefined)[] | undefined, locale: Locale = "en"): Screenshot[] {
  return (refs ?? []).map((r) => shot(r, locale)).filter((s): s is Screenshot => Boolean(s));
}

export function hasShot(id: string): boolean {
  return Boolean(entries[id]);
}

export const allScreenshots = entries;
