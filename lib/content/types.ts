import type { L } from "@/lib/i18n";

export type Category = "full-stack" | "saas" | "mobile" | "ai-automation" | "team";
export const categories: Category[] = ["full-stack", "saas", "mobile", "ai-automation", "team"];

/**
 * flagship  — homepage panel + long case study (Practify, RoutineKit, Vowenora)
 * showcase  — large Projects-page band + deep case study (AutopilotReels)
 * project   — card + compact case study
 * archived  — kept at its existing URL, listed in the archive section
 */
export type Tier = "flagship" | "showcase" | "project" | "archived";

export type StatusKind = "live" | "development" | "completed" | "archived";

/** Reference to a processed screenshot, e.g. "practify/home-desktop".
 *  Use an object to pick a locale-specific capture (e.g. RoutineKit EN/SV UI). */
export type ShotRef = { id: string | L; caption?: L };

export type Lane = { label: L; nodes: L[] };

export type Section = { title: L; body: L };

export type CaseStudy = {
  overview?: L;
  problem: L;
  goals?: L[];
  solution: L;
  whatExists?: { working: L[]; development: L[]; planned: L[]; note?: L };
  journeys?: (Section & { shot?: ShotRef })[];
  architecture?: { lanes: Lane[]; caption?: L };
  decisions?: Section[];
  challenges?: Section[];
  quality?: Partial<Record<"security" | "accessibility" | "testing" | "deployment", L>>;
  contribution: L;
  approach?: L;
  highlights?: L[];
  learned?: L;
};

export type Project = {
  slug: string;
  title: string;
  /** Serif italic display name (Vowenora's identity). */
  serifTitle?: boolean;
  tier: Tier;
  order: number;
  /** Shown in the homepage "More projects" grid. */
  homepage?: boolean;
  /** False keeps the project out of every public listing, route and sitemap. */
  published: boolean;
  /**
   * Retired from the curated portfolio: never listed, not in the sitemap,
   * served noindex at its pre-V2 English URL only, until Rebin approves the
   * final URL decision (see the URL retirement table in the review report).
   */
  retired?: boolean;
  categories: Category[];
  statusKind: StatusKind;
  status: L;
  /** One sentence for cards. */
  card: L;
  lead: L;
  year: string;
  timeline: L;
  role: L;
  stack: string[];
  /** CSS custom property holding the card tint, e.g. "--tint-zenbu". */
  tint: string;
  links: { live?: { href: string; label: string }; repo?: { href: string; label: string } };
  cover?: ShotRef;
  /** Flagship/showcase hero compositions. */
  hero?: { desktop?: ShotRef; mobile?: ShotRef; phones?: ShotRef[] };
  gallery: ShotRef[];
  caseStudy: CaseStudy;
  /** Internal notes for the approval document; never rendered. */
  internal?: string[];
};
