import type { L } from "@/lib/i18n";

/** Interface strings. Long-form content lives in the other content modules. */
export const ui = {
  skip: { en: "Skip to content", sv: "Hoppa till innehållet" },
  nav: {
    label: { en: "Main", sv: "Huvudmeny" },
    footer: { en: "Footer", sv: "Sidfot" },
    breadcrumb: { en: "Breadcrumb", sv: "Brödsmulor" },
    home: { en: "Home", sv: "Start" },
    projects: { en: "Projects", sv: "Projekt" },
    about: { en: "About", sv: "Om mig" },
    experience: { en: "Experience", sv: "Erfarenhet" },
    contact: { en: "Contact", sv: "Kontakt" },
  },
  language: {
    switchTo: { en: "Svenska", sv: "English" },
    switchLabel: { en: "Visa sidan på svenska", sv: "View this page in English" },
  },
  menu: {
    open: { en: "Menu", sv: "Meny" },
    close: { en: "Close", sv: "Stäng" },
    dialogLabel: { en: "Site menu", sv: "Webbplatsmeny" },
  },
  theme: {
    button: { en: "Theme", sv: "Tema" },
    system: { en: "System", sv: "System" },
    light: { en: "Light", sv: "Ljust" },
    dark: { en: "Dark", sv: "Mörkt" },
    appearance: { en: "Appearance", sv: "Utseende" },
    current: { en: "Theme: {theme}", sv: "Tema: {theme}" },
  },
  cv: {
    header: { en: "Download CV", sv: "Ladda ner CV" },
    short: { en: "CV", sv: "CV" },
    /** Screen-reader suffix after "Download CV" / "CV". */
    pdf: { en: "(PDF, English)", sv: "(PDF, svenska)" },
    english: { en: "CV in English (PDF)", sv: "CV in English (PDF)" },
    swedish: { en: "CV på svenska (PDF)", sv: "CV på svenska (PDF)" },
  },
  actions: {
    explore: { en: "Explore my work", sv: "Se mitt arbete" },
    readCase: { en: "Read the case study", sv: "Läs fallstudien" },
    seeAll: { en: "See all projects", sv: "Se alla projekt" },
    backToProjects: { en: "All projects", sv: "Alla projekt" },
    nextProject: { en: "Next project", sv: "Nästa projekt" },
    copyEmail: { en: "Copy email", sv: "Kopiera mejl" },
    copied: { en: "Email address copied", sv: "Mejladressen är kopierad" },
    copyFailed: {
      en: "Couldn’t copy. The address is rebinyoussef2@gmail.com",
      sv: "Det gick inte att kopiera. Adressen är rebinyoussef2@gmail.com",
    },
    openImage: { en: "Open image: {title}", sv: "Öppna bild: {title}" },
    visitSite: { en: "Visit {site}", sv: "Besök {site}" },
  },
  viewer: {
    label: { en: "Screenshot viewer", sv: "Bildvisare" },
    previous: { en: "Previous image", sv: "Föregående bild" },
    next: { en: "Next image", sv: "Nästa bild" },
    close: { en: "Close viewer", sv: "Stäng bildvisaren" },
    counter: { en: "Image {n} of {total}", sv: "Bild {n} av {total}" },
  },
  filter: {
    label: { en: "Filter projects", sv: "Filtrera projekt" },
    all: { en: "All", sv: "Alla" },
    showing: { en: "Showing {n} projects", sv: "Visar {n} projekt" },
    showingOne: { en: "Showing 1 project", sv: "Visar 1 projekt" },
    empty: { en: "No projects in this category yet.", sv: "Inga projekt i den här kategorin ännu." },
    showAll: { en: "Show all projects", sv: "Visa alla projekt" },
  },
  categories: {
    "full-stack": { en: "Full-stack", sv: "Fullstack" },
    saas: { en: "SaaS", sv: "SaaS" },
    mobile: { en: "Mobile", sv: "Mobil" },
    "ai-automation": { en: "AI & automation", sv: "AI och automation" },
    team: { en: "Team", sv: "Team" },
  },
  caseStudy: {
    facts: {
      status: { en: "Status", sv: "Status" },
      role: { en: "My role", sv: "Min roll" },
      timeline: { en: "Timeline", sv: "Tidslinje" },
      stack: { en: "Stack", sv: "Teknik" },
    },
    overview: { en: "Overview", sv: "Översikt" },
    problem: { en: "Problem", sv: "Problemet" },
    goals: { en: "Goals", sv: "Mål" },
    solution: { en: "Solution", sv: "Lösningen" },
    problemSolution: { en: "Problem and solution", sv: "Problem och lösning" },
    whatExists: { en: "What exists today", sv: "Det som finns i dag" },
    working: { en: "Working now", sv: "Fungerar nu" },
    inDevelopment: { en: "Built, not yet merged", sv: "Byggt, inte sammanslaget" },
    planned: { en: "Planned", sv: "Planerat" },
    journeys: { en: "Core journeys", sv: "Viktiga flöden" },
    screens: { en: "Screens", sv: "Skärmar" },
    moreScreens: { en: "More screens", sv: "Fler skärmar" },
    technology: { en: "Technology", sv: "Teknik" },
    architecture: { en: "Architecture", sv: "Arkitektur" },
    architectureNote: {
      en: "Drawn from the source code.",
      sv: "Ritad utifrån källkoden.",
    },
    decisions: { en: "Engineering decisions", sv: "Tekniska beslut" },
    challenges: { en: "Challenges and solutions", sv: "Utmaningar och lösningar" },
    quality: { en: "Security, accessibility, testing and deployment", sv: "Säkerhet, tillgänglighet, test och drift" },
    security: { en: "Security", sv: "Säkerhet" },
    accessibility: { en: "Accessibility", sv: "Tillgänglighet" },
    testing: { en: "Testing", sv: "Testning" },
    deployment: { en: "Deployment", sv: "Drift" },
    contribution: { en: "My contribution", sv: "Mitt bidrag" },
    approach: { en: "How it was built", sv: "Hur det byggdes" },
    highlights: { en: "Technical highlights", sv: "Tekniska höjdpunkter" },
    learned: { en: "What I learned", sv: "Vad jag lärde mig" },
    links: { en: "Links", sv: "Länkar" },
    noPublicLinks: {
      en: "The repository is private. I’m happy to walk through the code in an interview.",
      sv: "Kodförrådet är privat. Jag visar gärna koden på en intervju.",
    },
    seeCurrent: { en: "See my current projects", sv: "Se mina nuvarande projekt" },
  },
  sections: {
    selectedWork: { en: "Selected work", sv: "Utvalda projekt" },
    selectedWorkLead: {
      en: "Three products I’d walk you through in an interview, then more below.",
      sv: "Tre produkter jag gärna visar på en intervju, och fler längre ner.",
    },
    moreProjects: { en: "More projects", sv: "Fler projekt" },
    moreProjectsLead: {
      en: "Automation, AI, mobile and full-stack work beyond the three products above. Each has its own case study.",
      sv: "Automation, AI, mobil och fullstack utöver de tre produkterna ovan. Alla har en egen fallstudie.",
    },
    evidence: { en: "What the work shows", sv: "Det arbetet visar" },
    evidenceLead: {
      en: "Every line points to a project you can open.",
      sv: "Varje rad pekar på ett projekt du kan öppna.",
    },
    howIBuild: { en: "How I build", sv: "Så bygger jag" },
    about: { en: "About", sv: "Om mig" },
    taught: { en: "What that work taught me", sv: "Det arbetet lärde mig" },
    experience: { en: "Experience and education", sv: "Erfarenhet och utbildning" },
    legendSoftware: { en: "Software", sv: "Mjukvara" },
    legendBefore: { en: "Other work", sv: "Annat arbete" },
    experienceLead: {
      en: "Consulting, an internship, my own products and earlier work, with dates as they happened. Several ran in parallel.",
      sv: "Konsultuppdrag, LIA, egna produkter och tidigare arbete, med datum som de var. Flera pågick parallellt.",
    },
    education: { en: "Education", sv: "Utbildning" },
    languages: { en: "Languages", sv: "Språk" },
    skills: { en: "Technical skills", sv: "Tekniska färdigheter" },
    skillsLead: {
      en: "The skills from my CV, where I’ve used them at work, and the projects you can open to see them.",
      sv: "Färdigheterna från mitt CV, var jag har använt dem i arbetet och projekten där du kan se dem.",
    },
    skillsWork: { en: "At work", sv: "I arbetet" },
    skillsProjects: { en: "In projects", sv: "I projekt" },
    contact: { en: "Get in touch", sv: "Hör av dig" },
    contactLead: {
      en: "Email is the quickest way to reach me.",
      sv: "Mejl är det snabbaste sättet att nå mig.",
    },
    contactNote: { en: "Swedish or English, both work", sv: "svenska eller engelska, båda funkar" },
  },
  projectsPage: {
    title: { en: "Projects", sv: "Projekt" },
    lead: {
      en: "Nine projects that show what I build today: live products, apps in development, automation and AI. Every page shows real screens and says plainly what is live, what is in development and what I did.",
      sv: "Nio projekt som visar vad jag bygger i dag: live-produkter, appar under utveckling, automation och AI. Varje sida visar riktiga skärmar och säger rakt ut vad som är live, vad som är under utveckling och vad jag gjorde.",
    },
    note: { en: "the deep dives", sv: "fördjupningarna" },
    featured: { en: "Featured projects", sv: "Utvalda projekt" },
    showcaseKicker: { en: "Engineering deep dive", sv: "Teknisk fördjupning" },
    all: { en: "All projects", sv: "Alla projekt" },
    retiredNote: {
      en: "This earlier project is no longer part of my curated portfolio. The page stays available at its old address for now.",
      sv: "Det här tidigare projektet ingår inte längre i min portfolio. Sidan finns kvar på sin gamla adress tills vidare.",
    },
  },
  notFound: {
    title: { en: "Page not found", sv: "Sidan finns inte" },
    body: {
      en: "The link may be broken or the page has moved.",
      sv: "Länken kan vara trasig eller så har sidan flyttat.",
    },
    home: { en: "Back to the homepage", sv: "Till startsidan" },
    projects: { en: "Browse projects", sv: "Se projekten" },
  },
  footer: {
    line: {
      en: "Rebin Youssef. Designed and built by me with Next.js.",
      sv: "Rebin Youssef. Designad och byggd av mig med Next.js.",
    },
  },
} satisfies Record<string, unknown>;

export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? `{${key}}`));
}

export type UiString = L;
