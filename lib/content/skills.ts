import type { L } from "@/lib/i18n";

/**
 * Technical skills, grouped as in the CV. Three sources are kept apart:
 * - `skills`: exactly what the CV lists (no proficiency levels).
 * - `work`: assignments where the CV says the skill was used.
 * - `projects`: listed projects whose audited code demonstrates part of the
 *   group (enforced by tests: every slug must be a listed project).
 * A skill without work or project evidence is still a CV skill; the page
 * never claims more than that.
 */
export type SkillGroup = {
  title: L;
  skills: string[];
  work: string[];
  projects: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: { en: "Frontend", sv: "Frontend" },
    skills: ["React", "TypeScript", "JavaScript", "Next.js", "HTML", "CSS", "Tailwind CSS", "Redux", "Zustand"],
    work: ["IDi Profiling", "Greativ Innovation Group"],
    projects: ["practify", "vowenora", "ai-job-hunter", "checkin"],
  },
  {
    title: { en: "Mobile", sv: "Mobil" },
    skills: ["React Native", "Expo"],
    work: [],
    projects: ["routinekit", "aura-budget"],
  },
  {
    title: { en: "Backend", sv: "Backend" },
    skills: ["C#", ".NET", "ASP.NET Core", "Entity Framework", "Node.js", "Express", "NestJS", "REST API", "WebSockets", "JWT"],
    work: ["IDi Profiling", "Greativ Innovation Group"],
    projects: ["practify", "checkin", "aura-budget", "wedding-memories"],
  },
  {
    title: { en: "Databases", sv: "Databaser" },
    skills: ["PostgreSQL", "MySQL", "MongoDB", "SQL", "Prisma", "Supabase"],
    work: ["IDi Profiling", "Greativ Innovation Group"],
    projects: ["practify", "vowenora", "checkin", "technova-rag"],
  },
  {
    title: { en: "AI and automation", sv: "AI och automation" },
    skills: ["LLM", "RAG", "LangChain", "Ollama", "pgvector", "n8n", "Python"],
    work: [],
    projects: ["technova-rag", "ai-job-hunter", "autopilot-reels"],
  },
  {
    title: { en: "Testing", sv: "Testning" },
    skills: ["Playwright (E2E)", "Jest and Vitest (unit and integration)"],
    work: ["IDi Profiling"],
    projects: ["practify", "routinekit", "vowenora", "ai-job-hunter"],
  },
  {
    title: { en: "Cloud and DevOps", sv: "Moln och DevOps" },
    skills: ["Azure", "AWS (EC2, S3, Lambda, DynamoDB)", "Docker", "GitHub Actions", "CI/CD", "Vercel", "Git", "GitHub"],
    work: ["Greativ Innovation Group"],
    projects: ["practify", "checkin", "wedding-memories"],
  },
  {
    title: { en: "Ways of working", sv: "Arbetssätt" },
    skills: ["Agile (Scrum)", "Code review", "Accessibility (WCAG)", "Figma"],
    work: ["IDi Profiling"],
    projects: ["practify", "routinekit", "aura-budget"],
  },
];

/** Swedish display names for the few skills whose CV wording is Swedish. */
export const skillLabelSv: Record<string, string> = {
  "Jest and Vitest (unit and integration)": "Jest och Vitest (enhet och integration)",
  "Agile (Scrum)": "Agilt (Scrum)",
  "Code review": "Kodgranskning",
  "Accessibility (WCAG)": "Tillgänglighet (WCAG)",
};
