import type { L } from "@/lib/i18n";

/**
 * Personal content.
 *
 * Source of truth: Rebin's Swedish CV (CV_Rebin_Youssef2026.pdf, supplied
 * 30 Nov 2026). Facts below come from that CV; project facts come from the
 * repository audits. `provisional: true` marks wording or facts that Rebin
 * has not yet confirmed: they render in local review builds so they can be
 * read in context, and `npm run check:release` fails while any remain.
 * Nothing here may be invented.
 */
export type Provisional = { provisional?: boolean; note?: string };

export const location: L = { en: "Stockholm, Sweden", sv: "Stockholm, Sverige" };

export const hero = {
  availability: {
    text: {
      en: "Open to new opportunities in software engineering, product development and technology",
      sv: "Öppen för nya möjligheter inom mjukvaruutveckling, produktutveckling och IT",
    },
    provisional: false,
    note: "Availability wording chosen by Rebin (30 Nov 2026).",
  },
  /** Positioning. "Product engineer" describes the approach, not a past job title. */
  role: {
    en: "Full-Stack Developer & Product Engineer",
    sv: "Fullstack- och produktutvecklare",
  },
  intro: {
    en: "I build software across web, mobile, SaaS, AI and automation, from idea to production: a live internship platform, an offline-first app for visual routines and a wedding platform in development.",
    sv: "Jag bygger mjukvara inom webb, mobil, SaaS, AI och automation, från idé till produktion: en LIA-plattform som är live, en app för visuella rutiner som fungerar offline och en bröllopsplattform under utveckling.",
  },
  note: { en: "start here, it’s live", sv: "börja här, den är live" },
} as const;

/**
 * CV files (served from /public/cv). A test asserts every non-null path
 * exists and is a PDF. The English PDF is a translation of the Swedish
 * original. `publicationApproved` stays false until Rebin approves public
 * distribution of the PDFs (they contain contact details); the release gate
 * fails until then.
 */
export const cvFiles: { en: string | null; sv: string | null } = {
  en: "/cv/rebin-youssef-cv-en.pdf",
  sv: "/cv/rebin-youssef-cv-sv.pdf",
};

export const cvPublication = {
  /** Approved by Rebin on 30 Nov 2026 for the sanitised versions only (no phone number, no driving licence). */
  publicationApproved: true,
  note: "Public CVs exclude the phone number and driving licence; the original private CV is never published.",
};

/**
 * Wording that still needs Rebin's explicit approval. The release gate fails
 * while any of these is false.
 */
export const wordingApprovals = {
  projectContributions: {
    approved: true,
    note: "Contribution wording for all nine projects approved by Rebin (30 Nov 2026) and checked against the audit evidence.",
  },
};

export const howIBuild: { title: L; body: L; provisional?: boolean; note?: string }[] = [
  {
    title: { en: "Start with the problem", sv: "Börja med problemet" },
    body: {
      en: "Practify began with my own LIA. I knew where the process broke because I had been through it as a student.",
      sv: "Practify började med min egen LIA. Jag visste var processen brast eftersom jag själv gått igenom den som student.",
    },
  },
  {
    title: { en: "Write it down, then build in short steps", sv: "Skriv ner det, bygg sedan i korta steg" },
    body: {
      en: "RoutineKit and Vowenora are built in short sprints, each closed with a written review. Vowenora started from a full written engineering handoff.",
      sv: "RoutineKit och Vowenora byggs i korta sprintar som avslutas med en skriven genomgång. Vowenora började med en fullständig skriven teknisk överlämning.",
    },
  },
  {
    title: { en: "Test as I go", sv: "Testa löpande" },
    body: {
      en: "Unit, integration and browser tests run alongside the code: Jest, Vitest and Playwright in Practify, Maestro end-to-end flows in RoutineKit, Playwright in Vowenora.",
      sv: "Enhets-, integrations- och webbläsartester körs tillsammans med koden: Jest, Vitest och Playwright i Practify, Maestro-flöden i RoutineKit och Playwright i Vowenora.",
    },
  },
  {
    title: { en: "Ship, then keep improving", sv: "Släpp, och fortsätt förbättra" },
    body: {
      en: "Practify is live and on its second interface version, with explained matches and application timelines.",
      sv: "Practify är live och i sin andra gränssnittsversion, med förklarade matchningar och tidslinjer för ansökningar.",
    },
  },
];

/** Shown under How I build, on the homepage and the About page. Approved by Rebin (30 Nov 2026). */
export const aiWorkflow = {
  text: {
    en: "My engineering workflow combines software architecture, modern development tools, AI-assisted development, code review, automated testing and continuous improvement. I focus on building reliable, maintainable software and take responsibility for the technical decisions and quality of my work.",
    sv: "Mitt arbetssätt kombinerar systemarkitektur, moderna utvecklingsverktyg, AI-assisterad utveckling, kodgranskning, automatiserad testning och kontinuerlig förbättring. Jag fokuserar på att bygga tillförlitlig och underhållbar mjukvara och tar ansvar för mina tekniska beslut och kvaliteten i mitt arbete.",
  },
  provisional: false,
  note: "General AI-assisted engineering statement approved by Rebin (30 Nov 2026).",
};

export const about = {
  lead: {
    text: {
      en: "I build complete products, and I start with the person who will use them.",
      sv: "Jag bygger kompletta produkter och börjar med den som ska använda dem.",
    },
    provisional: false,
    note: "About lead approved by Rebin (30 Nov 2026).",
  },
  paragraphs: [
    {
      en: "I’m a full-stack developer and product engineer with experience from software consulting, agile teams and my own products. I work across the whole lifecycle: idea, design and architecture, then frontend, backend, databases, testing and deployment.",
      sv: "Jag är fullstack- och produktutvecklare med erfarenhet av konsultuppdrag, agila team och egna produkter. Jag arbetar med hela kedjan: idé, design och arkitektur, och sedan frontend, backend, databaser, testning och driftsättning.",
    },
    {
      en: "I started with software consulting in 2019. Part-time at Greativ Innovation Group, I built frontend and backend for a web platform that connects people with legal professionals across Sweden, including its search for lawyers by area of law, location and language.",
      sv: "Jag började med konsultuppdrag 2019. På deltid hos Greativ Innovation Group byggde jag frontend och backend för en webbplattform som kopplar ihop privatpersoner med jurister i hela Sverige, bland annat sökningen efter advokater utifrån rättsområde, ort och språk.",
    },
    {
      en: "From 2024 to 2026 I trained as a frontend developer and earned a higher vocational diploma. I did my internship at IDi Profiling in Stockholm, where I now work as a consultant: React and TypeScript in the frontend, C#/.NET in the backend, automated tests and PostgreSQL migrations, delivered in sprints.",
      sv: "2024–2026 utbildade jag mig till frontendutvecklare och tog yrkeshögskoleexamen. Min LIA gjorde jag på IDi Profiling i Stockholm, där jag nu arbetar som konsult: React och TypeScript i frontend, C#/.NET i backend, automatiserade tester och PostgreSQL-migreringar, levererat i sprintar.",
    },
    {
      en: "From 2019 to 2024 I also worked with young people in Eskilstuna, in schools, youth centres and outreach. It taught me to listen before I build, and it is the reason Checkin exists.",
      sv: "Mellan 2019 och 2024 arbetade jag också med unga i Eskilstuna, i skolor, på fritidsgårdar och i uppsökande arbete. Det lärde mig att lyssna innan jag bygger, och det är anledningen till att Checkin finns.",
    },
    {
      en: "On my own I build products across web, mobile, SaaS, AI and automation, with a focus on accessibility, reliability and real usefulness: Practify, RoutineKit, Vowenora and the other projects on this site.",
      sv: "På egen hand bygger jag produkter inom webb, mobil, SaaS, AI och automation, med fokus på tillgänglighet, tillförlitlighet och verklig nytta: Practify, RoutineKit, Vowenora och de andra projekten på sidan.",
    },
  ] as L[],
  paragraphsProvisional: false,
  taught: {
    provisional: false,
    note: "",
    items: [
      {
        title: { en: "Collaboration", sv: "Samarbete" },
        body: {
          en: "Working with schools and other agencies around the same young person.",
          sv: "Att samverka med skola och andra aktörer kring samma ungdom.",
        },
      },
      {
        title: { en: "Communication", sv: "Kommunikation" },
        body: {
          en: "Meeting young people with very different needs, with a low-arousal approach.",
          sv: "Att möta unga med olika behov, med ett lågaffektivt bemötande.",
        },
      },
      {
        title: { en: "Real needs", sv: "Verkliga behov" },
        body: {
          en: "Outreach work showed me what a field team needs. That became Checkin.",
          sv: "Det uppsökande arbetet visade vad ett fältteam behöver. Det blev Checkin.",
        },
        link: "/projects/checkin",
      },
      {
        title: { en: "Responsibility", sv: "Ansvar" },
        body: {
          en: "Documenting under confidentiality, where the details matter.",
          sv: "Att dokumentera under sekretess, där detaljerna spelar roll.",
        },
      },
    ],
  },
};

/** What kind of engagement a role was. Only types the CV states are used. */
export type RoleKind = "consulting" | "internship" | "independent" | "other";

export type TimelineRole = {
  period: L;
  title: L;
  /** Engagement label shown next to the period, when the CV states it. */
  tag?: L;
  body: L;
  tech?: string[];
  kind: RoleKind;
};

/** One organisation with one or more roles (IDi Profiling has two). */
export type TimelineEntry = Provisional & {
  org: L;
  roles: TimelineRole[];
};

/**
 * Experience, newest first by start date. Every entry is from the CV.
 * Periods overlap (consulting, education, independent work and youth work
 * ran in parallel) and are shown as stated, never added together.
 */
export const timeline: TimelineEntry[] = [
  {
    org: { en: "IDi Profiling, Stockholm", sv: "IDi Profiling, Stockholm" },
    roles: [
      {
        period: { en: "Jun 2026 – present", sv: "jun 2026 – pågående" },
        title: { en: "Full-Stack Developer — Consultant", sv: "Fullstackutvecklare, konsultuppdrag" },
        tag: { en: "Consulting", sv: "Konsultuppdrag" },
        body: {
          en: "New features for the company’s analytics platform in a cross-functional agile team, with React and TypeScript in the frontend and C#/.NET in the backend. Automated tests for new functionality, PostgreSQL migrations in production, continuous delivery in sprints.",
          sv: "Nya funktioner på företagets analysplattform i ett tvärfunktionellt agilt team, med React och TypeScript i frontend och C#/.NET i backend. Automatiserade tester för ny funktionalitet, databasmigreringar mot PostgreSQL i produktion och löpande leveranser i sprintar.",
        },
        tech: ["React", "TypeScript", "C#", ".NET", "PostgreSQL"],
        kind: "consulting",
      },
      {
        period: { en: "Jan – Jun 2026", sv: "jan – jun 2026" },
        title: { en: "Frontend & Full-Stack Developer Intern", sv: "Frontend- och fullstackutvecklare (LIA)" },
        tag: { en: "Internship (LIA)", sv: "LIA" },
        body: {
          en: "Internship within my education, with the same work, which I then continued as a consultant.",
          sv: "Praktik inom utbildningen med samma arbetsuppgifter, som jag därefter fortsatte med som konsult.",
        },
        kind: "internship",
      },
    ],
  },
  {
    org: { en: "Independent, Sweden", sv: "Självständigt, Sverige" },
    roles: [
      {
        period: { en: "Apr 2022 – present", sv: "apr 2022 – pågående" },
        title: { en: "Full-Stack Developer — Independent Projects", sv: "Fullstackutvecklare, egna projekt" },
        tag: { en: "Own projects", sv: "Egna projekt" },
        body: {
          en: "I design, build and deploy my own products from idea to production, including Practify, RoutineKit, Vowenora, Aura Budget and Checkin. The whole chain: architecture, frontend, backend, databases, automated tests, CI/CD and deployment. Each project’s own dates are on its case study.",
          sv: "Jag designar, bygger och driftsätter egna produkter från idé till drift, bland annat Practify, RoutineKit, Vowenora, Aura Budget och Checkin. Hela kedjan: arkitektur, frontend, backend, databaser, automatiserade tester, CI/CD och driftsättning. Varje projekts egna datum står i fallstudien.",
        },
        kind: "independent",
      },
    ],
  },
  {
    org: { en: "Greativ Innovation Group AB", sv: "Greativ Innovation Group AB" },
    roles: [
      {
        period: { en: "May 2019 – Sep 2020", sv: "maj 2019 – sep 2020" },
        title: { en: "Full-Stack Developer — Part-Time Consultant", sv: "Fullstackutvecklare, konsultuppdrag (deltid)" },
        tag: { en: "Consulting, part-time", sv: "Konsultuppdrag, deltid" },
        body: {
          en: "Worked closely with the CTO and founder to design and build a web platform connecting individuals with legal professionals across Sweden. Frontend and backend, including a search engine for finding lawyers by area of law, location and language. Took part in architecture decisions, feature development and technical problem-solving.",
          sv: "Samarbetade nära CTO och grundare för att designa och utveckla en webbplattform som kopplar ihop privatpersoner med jurister i hela Sverige. Frontend och backend, bland annat en sökmotor där användare hittar advokater utifrån rättsområde, ort och språk. Deltog i arkitekturbeslut, funktionsutveckling och teknisk problemlösning.",
        },
        tech: ["React", "JavaScript", "Node.js", "Express", "MongoDB", "AWS EC2"],
        kind: "consulting",
      },
    ],
  },
  {
    org: { en: "Trygga unga-enheten, Eskilstuna kommun", sv: "Trygga unga-enheten, Eskilstuna kommun" },
    roles: [
      {
        period: { en: "Jan 2019 – Jul 2024", sv: "jan 2019 – jul 2024" },
        title: { en: "Youth Worker & Youth Recreation Leader", sv: "Fritidsledare och ungdomsarbetare" },
        body: {
          en: "Met young people with different needs in schools, youth centres and outreach work, with a low-arousal approach. Documented under confidentiality and worked with schools and other agencies. This is the experience behind Checkin.",
          sv: "Mötte ungdomar med olika behov i skolor, på fritidsgårdar och i uppsökande arbete, med lågaffektivt bemötande. Dokumenterade under sekretess och samverkade med skola och andra aktörer. Erfarenheten ligger bakom Checkin.",
        },
        kind: "other",
      },
    ],
  },
];

export type EducationEntry = Provisional & { period: L; title: L; org: L; body: L };

export const education: EducationEntry[] = [
  {
    period: { en: "Aug 2024 – Jun 2026", sv: "aug 2024 – jun 2026" },
    title: {
      en: "Higher Vocational Education Diploma — Frontend Developer",
      sv: "Yrkeshögskoleexamen — Frontend Developer",
    },
    org: { en: "Folkhögskolan Göteborg", sv: "Folkhögskolan Göteborg" },
    body: {
      en: "Two-year post-secondary programme in frontend and web development, including an internship (LIA) at IDi Profiling.",
      sv: "Tvåårig eftergymnasial utbildning inom frontend- och webbutveckling, med LIA på IDi Profiling.",
    },
    provisional: false,
    note: "School name and awarded diploma confirmed by Rebin (30 Nov 2026).",
  },
];

export const spokenLanguages: { name: L; level: L }[] = [
  { name: { en: "Swedish", sv: "Svenska" }, level: { en: "fluent", sv: "flytande" } },
  { name: { en: "English", sv: "Engelska" }, level: { en: "fluent", sv: "flytande" } },
  { name: { en: "Assyrian", sv: "Assyriska" }, level: { en: "native", sv: "modersmål" } },
];
