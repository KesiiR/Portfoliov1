import type { Category, Project } from "../types";
import { practify, routinekit, vowenora } from "./flagships";
import { autopilotReels } from "./showcase";
import { aiJobHunter, auraBudget, checkin, technova, weddingMemories, zenbu } from "./projects";
import { airbeanChatbot, bulletinBoard, languageCoach, strajkBowling } from "./archived";

/**
 * All projects. Plotzi Films is intentionally absent until its repository and
 * real output are confirmed; Klang is left out (no real screens). Zenbu and the
 * four course projects are retired from the curated portfolio (2026-11-30).
 */
const all: Project[] = [
  practify,
  routinekit,
  vowenora,
  autopilotReels,
  weddingMemories,
  aiJobHunter,
  auraBudget,
  checkin,
  technova,
  zenbu,
  strajkBowling,
  bulletinBoard,
  airbeanChatbot,
  languageCoach,
].sort((a, b) => a.order - b.order);

/** The curated, listed portfolio (nine projects). */
export const projects = all.filter((p) => p.published && !p.retired);

/** Pre-V2 URLs kept reachable (unlisted, noindex) pending the retirement decision. */
export const retiredProjects = all.filter((p) => p.published && p.retired);

export const flagships = projects.filter((p) => p.tier === "flagship");
export const showcase = projects.filter((p) => p.tier === "showcase");
/** Every listed project in display order. */
export const activeProjects = projects;
/** Cards in the homepage "More projects" grid. */
export const homepageProjects = projects.filter((p) => p.homepage);

/** Listed projects only — used by every listing, link and the sitemap. */
export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** A project that has a page at this locale (listed, or retired in English only). */
export function getRoutableProject(slug: string, locale: "en" | "sv"): Project | undefined {
  return getProject(slug) ?? (locale === "en" ? retiredProjects.find((p) => p.slug === slug) : undefined);
}

export function routableSlugs(locale: "en" | "sv"): string[] {
  return [...projects, ...(locale === "en" ? retiredProjects : [])].map((p) => p.slug);
}

/** The next listed project in reading order, wrapping around. */
export function nextProject(slug: string): Project {
  const index = projects.findIndex((p) => p.slug === slug);
  return projects[(index + 1) % projects.length] ?? projects[0];
}

export function categoriesInUse(): Category[] {
  const set = new Set<Category>();
  projects.forEach((p) => p.categories.forEach((c) => set.add(c)));
  return (["full-stack", "saas", "mobile", "ai-automation", "team"] as Category[]).filter((c) => set.has(c));
}

export { all as allProjectsIncludingUnpublished };
