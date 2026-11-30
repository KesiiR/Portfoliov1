import type { L } from "@/lib/i18n";

/**
 * Personal content.
 *
 * `provisional: true` marks wording that Rebin has not yet confirmed. It is
 * rendered in local review builds so it can be read in context, and
 * `npm run check:release` fails while any provisional item remains.
 * Nothing here may be invented: dates and roles come from the existing
 * site's Experience page (written by Rebin) and must be re-confirmed.
 */
export type Provisional = { provisional?: boolean; note?: string };

export const hero = {
  availability: {
    text: {
      en: "Open to full-stack and software developer roles in Sweden",
      sv: "Söker roller som fullstack- och mjukvaruutvecklare i Sverige",
    },
    provisional: true,
    note: "Availability wording — confirm it is still true and phrased as you want.",
  },
  role: {
    en: "Full-stack developer / Software developer",
    sv: "Fullstack-utvecklare / Mjukvaruutvecklare",
  },
  intro: {
    en: "I build complete applications, from the database to the deploy: a live internship platform, an offline-first mobile app for visual routines, and a wedding platform in development.",
    sv: "Jag bygger kompletta applikationer, från databasen till driftsättningen: en LIA-plattform som är live, en mobilapp för visuella rutiner som fungerar offline och en bröllopsplattform under utveckling.",
  },
  note: { en: "start here, it’s live", sv: "börja här, den är live" },
} as const;

/**
 * CV files. Leave a value as null until the approved PDF exists in
 * /public/cv — every CV button stays hidden until then, so no broken links
 * can ship. A test asserts that every non-null path exists on disk.
 */
export const cvFiles: { en: string | null; sv: string | null } = {
  en: null,
  sv: null,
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

/** Shown under How I build. Wording proposed by Rebin, pending final approval. */
export const aiWorkflow = {
  text: {
    en: "Several of my newer projects were developed with an AI-assisted engineering workflow. I set the product requirements and architecture, direct the implementation, and review, test and debug what ships. Each case study says where that applies.",
    sv: "Flera av mina nyare projekt är utvecklade med ett AI-assisterat arbetssätt. Jag sätter kraven och arkitekturen, styr implementationen och granskar, testar och felsöker det som släpps. Varje fallstudie säger var det gäller.",
  },
  provisional: true,
  note: "Your proposed AI-assisted development wording — approve or edit.",
};

export const about = {
  lead: {
    text: {
      en: "I spent years working with young people before I wrote production code. I still start with the person who will use the thing.",
      sv: "Jag arbetade i flera år med unga innan jag skrev produktionskod. Jag börjar fortfarande med den som ska använda det jag bygger.",
    },
    provisional: true,
    note: "D1 said “ten years”; the dates on your Experience page (2016 to now) support roughly ten. Confirm the wording.",
  },
  paragraphs: [
    {
      en: "I’ve worked at a treatment home in Flen, as a mentor for students with special needs, in supported housing, and since 2022 as a youth recreation leader for Eskilstuna kommun.",
      sv: "Jag har arbetat på ett behandlingshem i Flen, som mentor för elever med särskilda behov, på ett stödboende och sedan 2022 som fritidsledare i Eskilstuna kommun.",
    },
    {
      en: "Curiosity about how things work underneath took me into programming and a frontend developer education. During my LIA at IDi Profiling I shipped React features, C#/.NET code and PostgreSQL migrations in a small team, and found out I like the whole stack.",
      sv: "Nyfikenheten på hur saker fungerar under ytan tog mig till programmering och en utbildning till frontendutvecklare. Under min LIA på IDi Profiling skeppade jag React-funktioner, C#/.NET-kod och PostgreSQL-migreringar i ett litet team, och upptäckte att jag gillar hela stacken.",
    },
    {
      en: "Since then I’ve built complete products on my own: Practify, RoutineKit, Vowenora and the projects on this site. I’m looking for a team where I can keep doing that, and learn from people better than me.",
      sv: "Sedan dess har jag byggt kompletta produkter på egen hand: Practify, RoutineKit, Vowenora och projekten på den här sidan. Nu söker jag ett team där jag kan fortsätta med det, och lära mig av folk som är bättre än jag.",
    },
  ] as L[],
  paragraphsProvisional: true,
  taught: {
    provisional: true,
    note: "The four “What that work taught me” lines and the RoutineKit link — confirm.",
    items: [
      {
        title: { en: "Collaboration", sv: "Samarbete" },
        body: {
          en: "Working with social services, schools and the police on the same young person’s situation.",
          sv: "Att arbeta med socialtjänst, skola och polis kring samma ungdoms situation.",
        },
      },
      {
        title: { en: "Communication", sv: "Kommunikation" },
        body: {
          en: "Explaining decisions to young people and to the adults and authorities around them.",
          sv: "Att förklara beslut för unga och för vuxna och myndigheter runt dem.",
        },
      },
      {
        title: { en: "Real needs", sv: "Verkliga behov" },
        body: {
          en: "Helping young adults build daily structure, which is close to what RoutineKit does.",
          sv: "Att hjälpa unga vuxna bygga upp en vardagsstruktur, vilket ligger nära det RoutineKit gör.",
        },
        link: "/projects/routinekit",
      },
      {
        title: { en: "Responsibility", sv: "Ansvar" },
        body: {
          en: "Being the one who follows up, in jobs where that matters.",
          sv: "Att vara den som följer upp, i jobb där det spelar roll.",
        },
      },
    ],
  },
};

export type TimelineEntry = {
  period: L;
  title: L;
  org: L;
  body: L;
  kind: "software" | "before";
  provisional?: boolean;
  note?: string;
};

/**
 * Experience. Education is intentionally absent until Rebin supplies the
 * programme, school and years — nothing bracketed may ship.
 */
export const timeline: TimelineEntry[] = [
  {
    period: { en: "2025 to now", sv: "2025 till nu" },
    title: { en: "Full-stack developer, own projects", sv: "Fullstack-utvecklare, egna projekt" },
    org: { en: "Independent", sv: "Självständigt" },
    body: {
      en: "Practify, RoutineKit, Vowenora and the other projects on this site. Not employment.",
      sv: "Practify, RoutineKit, Vowenora och de andra projekten på sidan. Inte en anställning.",
    },
    kind: "software",
    provisional: true,
    note: "Confirm “2025 to now” and the wording.",
  },
  {
    period: { en: "Jan to Jun 2026", sv: "jan till jun 2026" },
    title: { en: "Frontend developer (LIA)", sv: "Frontendutvecklare (LIA)" },
    org: { en: "IDi Profiling, Stockholm", sv: "IDi Profiling, Stockholm" },
    body: {
      en: "React, C#/.NET and PostgreSQL migrations in a small team.",
      sv: "React, C#/.NET och PostgreSQL-migreringar i ett litet team.",
    },
    kind: "software",
    provisional: true,
    note: "Confirm the LIA dates and location.",
  },
  {
    period: { en: "2022 to now", sv: "2022 till nu" },
    title: { en: "Youth recreation leader", sv: "Fritidsledare" },
    org: { en: "Eskilstuna kommun", sv: "Eskilstuna kommun" },
    body: {
      en: "Young people aged 12 to 20, together with social services, schools and police.",
      sv: "Unga mellan 12 och 20 år, i samverkan med socialtjänst, skola och polis.",
    },
    kind: "before",
    provisional: true,
    note: "From your current Experience page — confirm it is still current.",
  },
  {
    period: { en: "2022", sv: "2022" },
    title: { en: "Support worker (substitute)", sv: "Stödassistent (vikarie)" },
    org: { en: "Ärsta & Klostergatan supported housing, Eskilstuna", sv: "Ärsta & Klostergatans stödboende, Eskilstuna" },
    body: {
      en: "Daily structure, contact with authorities and schooling for young adults.",
      sv: "Vardagsstruktur, myndighetskontakter och skolgång för unga vuxna.",
    },
    kind: "before",
  },
  {
    period: { en: "2020 to 2021", sv: "2020 till 2021" },
    title: { en: "Student mentor", sv: "Elevmentor" },
    org: { en: "Stenhammarsskolan, Flen", sv: "Stenhammarsskolan, Flen" },
    body: {
      en: "Students with special needs; attendance and a safer school environment.",
      sv: "Elever med särskilda behov; närvaro och trygghet i skolan.",
    },
    kind: "before",
  },
  {
    period: { en: "2016 to 2020", sv: "2016 till 2020" },
    title: { en: "Care assistant / support worker", sv: "Behandlingsassistent" },
    org: { en: "Meby Behandlingshem, Flen", sv: "Meby Behandlingshem, Flen" },
    body: {
      en: "Four years supporting young people at risk.",
      sv: "Fyra år med ungdomar i utsatta situationer.",
    },
    kind: "before",
  },
];
