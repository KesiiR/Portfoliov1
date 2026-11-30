import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { getRoutableProject } from "@/lib/content/projects";
import { absoluteUrl, site } from "@/lib/site";

const pages = {
  "/": {
    title: {
      en: "Rebin Youssef — Full-Stack Developer & Product Engineer, Stockholm",
      sv: "Rebin Youssef — Fullstack- och produktutvecklare, Stockholm",
    },
    description: {
      en: "Full-stack developer and product engineer in Stockholm, Sweden. React, TypeScript, .NET and Node.js across web, mobile, SaaS, AI and automation, with case studies from real projects.",
      sv: "Fullstack- och produktutvecklare i Stockholm. React, TypeScript, .NET och Node.js inom webb, mobil, SaaS, AI och automation, med fallstudier från riktiga projekt.",
    },
  },
  "/projects": {
    title: { en: "Projects", sv: "Projekt" },
    description: {
      en: "Every project by Rebin Youssef: live products, apps in development, team work and course projects, each with a case study.",
      sv: "Alla projekt av Rebin Youssef: live-produkter, appar under utveckling, teamarbete och kursprojekt, var och en med en fallstudie.",
    },
  },
  "/about": {
    title: { en: "About", sv: "Om mig" },
    description: {
      en: "Rebin Youssef, full-stack developer and product engineer: software consulting, agile teams, his own products and years of working with people.",
      sv: "Rebin Youssef, fullstack- och produktutvecklare: konsultuppdrag, agila team, egna produkter och flera år av arbete med människor.",
    },
  },
  "/experience": {
    title: { en: "Experience", sv: "Erfarenhet" },
    description: {
      en: "Experience of Rebin Youssef: full-stack consulting, an internship, independent products, frontend and backend skills, education and languages.",
      sv: "Rebin Youssefs erfarenhet: fullstack-konsultuppdrag, LIA, egna produkter, frontend- och backendkompetens, utbildning och språk.",
    },
  },
  "/contact": {
    title: { en: "Contact", sv: "Kontakt" },
    description: {
      en: "Get in touch with Rebin Youssef by email, LinkedIn or GitHub. Swedish or English, both work.",
      sv: "Kontakta Rebin Youssef via mejl, LinkedIn eller GitHub. Svenska eller engelska, båda funkar.",
    },
  },
} as const;

export type StaticPath = keyof typeof pages;

export function staticPageMetadata(locale: Locale, path: StaticPath): Metadata {
  const page = pages[path];
  return pageMetadata({
    locale,
    path,
    title: page.title[locale],
    description: page.description[locale],
    absoluteTitle: path === "/",
    image: `${site.url}/og/${locale}`,
  });
}

export function projectMetadata(locale: Locale, slug: string): Metadata {
  const project = getRoutableProject(slug, locale);
  if (!project) return { title: locale === "en" ? "Project not found" : "Projektet finns inte" };
  if (project.retired) {
    // Unlisted, English-only page kept at its pre-V2 URL until the retirement
    // decision: not indexed, no Swedish alternate, links still followed.
    return {
      title: project.title,
      description: project.card.en,
      alternates: { canonical: absoluteUrl(`/projects/${slug}`) },
      robots: { index: false, follow: true },
    };
  }
  return pageMetadata({
    locale,
    path: `/projects/${slug}`,
    title: locale === "en" ? `${project.title} — case study` : `${project.title} — fallstudie`,
    description: project.card[locale],
    type: "article",
  });
}
