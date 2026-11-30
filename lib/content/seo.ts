import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { getRoutableProject } from "@/lib/content/projects";
import { absoluteUrl, site } from "@/lib/site";

const pages = {
  "/": {
    title: {
      en: "Rebin Youssef — Full-stack developer in Sweden",
      sv: "Rebin Youssef — Fullstack-utvecklare i Sverige",
    },
    description: {
      en: "Full-stack developer in Sweden. Practify, RoutineKit, Vowenora and more, with case studies and real screens from each project.",
      sv: "Fullstack-utvecklare i Sverige. Practify, RoutineKit, Vowenora och fler projekt, med fallstudier och riktiga skärmar från varje projekt.",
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
      en: "From years of working with young people to building complete software products. How Rebin Youssef works and what he has done.",
      sv: "Från flera år med unga till att bygga kompletta mjukvaruprodukter. Hur Rebin Youssef arbetar och vad han har gjort.",
    },
  },
  "/experience": {
    title: { en: "Experience", sv: "Erfarenhet" },
    description: {
      en: "Experience of Rebin Youssef: independent full-stack projects, an LIA internship and earlier work with young people.",
      sv: "Rebin Youssefs erfarenhet: egna fullstack-projekt, en LIA-praktik och tidigare arbete med unga.",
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
