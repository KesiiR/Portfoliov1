import { projects, retiredProjects } from "../lib/content/projects";

export const staticPaths = ["/", "/projects", "/about", "/experience", "/contact"];
export const projectPaths = projects.map((p) => `/projects/${p.slug}`);
export const allPaths = [...staticPaths, ...projectPaths];
export const sv = (p: string) => (p === "/" ? "/sv" : `/sv${p}`);
export const allLocalizedPaths = [...allPaths, ...allPaths.map(sv)];

/** The approved, curated selection (2026-11-30). */
export const approvedSlugs = [
  "practify",
  "routinekit",
  "vowenora",
  "autopilot-reels",
  "wedding-memories",
  "ai-job-hunter",
  "aura-budget",
  "checkin",
  "technova-rag",
];

/** Pre-V2 project URLs retired from the portfolio, kept unlisted + noindex pending approval. */
export const retiredPaths = retiredProjects.map((p) => `/projects/${p.slug}`);

/** Project titles that must never appear in a public listing. */
export const excludedTitles = [
  "Zenbu",
  "Strajk Bowling",
  "Bulletin Board",
  "AirBean",
  "Language Coach",
  "Klang",
  "Plotzi",
  "VisionXI",
  "OddlyCaught",
  "momentum",
  "FoodnGo",
  "StoryForge",
  "TubeyHQ",
];

/** URLs that existed on the live site before V2 and are still part of the portfolio. */
export const legacyPaths = ["/", "/about", "/projects", "/experience", "/contact", "/projects/practify", "/projects/technova-rag"];

/** Text that must never reach a rendered page. */
export const forbidden =
  /Screenshot needed|\bVerify\b|lorem ipsum|\bTODO\b|\[(Programme|School|years|år|Skola|Utbildning)\]|Portrait to be supplied|placeholder/i;
