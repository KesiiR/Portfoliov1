import type { Project } from "../types";

const rk = (name: string) => ({ en: `routinekit/${name}-en`, sv: `routinekit/${name}-sv` });

/**
 * Flagships. Every statement here was checked against the repositories
 * (preparation report, 2026-11-30). Counts are documented results from the
 * repositories' own review documents, not tests run by this portfolio.
 */
export const practify: Project = {
  slug: "practify",
  title: "Practify",
  tier: "flagship",
  order: 1,
  published: true,
  categories: ["full-stack", "saas"],
  statusKind: "live",
  status: { en: "Live at practify.se", sv: "Live på practify.se" },
  card: {
    en: "An internship platform for Swedish vocational education: students, employers and coordinators in one app.",
    sv: "En LIA-plattform för yrkesutbildningar: studenter, arbetsgivare och utbildningsledare i samma app.",
  },
  lead: {
    en: "My own LIA ran on email threads and logbooks in Word. Practify puts the whole process in one place.",
    sv: "Min egen LIA sköttes via mejltrådar och loggböcker i Word. Practify samlar hela processen på ett ställe.",
  },
  year: "2026",
  timeline: { en: "2026, live and still developed", sv: "2026, live och utvecklas vidare" },
  role: { en: "Solo: product, design, code, tests and deployment", sv: "Ensam: produkt, design, kod, tester och drift" },
  stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Redux Toolkit", "Node.js", "Express", "MongoDB", "Socket.IO", "Cloudflare Pages", "Render"],
  tint: "--tint-practify",
  links: { live: { href: "https://www.practify.se", label: "practify.se" } },
  cover: { id: "practify/lia-desktop" },
  hero: { desktop: { id: "practify/lia-desktop" }, mobile: { id: "practify/home-mobile" } },
  gallery: [
    { id: "practify/home-desktop" },
    { id: "practify/student-dashboard" },
    { id: "practify/matching" },
    { id: "practify/application-timeline" },
    { id: "practify/employer-applicants" },
    { id: "practify/coordinator-class" },
    { id: "practify/logbook" },
  ],
  caseStudy: {
    overview: {
      en: "Practify covers the whole LIA process: finding a placement, applying, following the application, interviews and the logbook during the placement. Students, employers and coordinators each get their own part of the same app, working on the same data.",
      sv: "Practify täcker hela LIA-processen: hitta en plats, söka, följa ansökan, intervjuer och loggboken under praktiken. Studenter, arbetsgivare och utbildningsledare får var sin del av samma app och arbetar med samma data.",
    },
    problem: {
      en: "During my own LIA the process was scattered. Students and coordinators emailed back and forth, employers had no direct way to reach students, and logbooks lived on paper or in Word. Nobody had the full picture, and everyone lost time.",
      sv: "Under min egen LIA var processen splittrad. Studenter och utbildningsledare mejlade fram och tillbaka, arbetsgivare kunde inte nå studenterna direkt och loggböckerna fanns på papper eller i Word. Ingen hade hela bilden, och alla tappade tid.",
    },
    goals: [
      { en: "One place for students, employers and coordinators", sv: "En plats för studenter, arbetsgivare och utbildningsledare" },
      { en: "Placement search that works without an account", sv: "Sökning efter platser som fungerar utan konto" },
      { en: "A clear status for every application", sv: "Tydlig status för varje ansökan" },
      { en: "A logbook coordinators can actually follow", sv: "En loggbok som utbildningsledaren faktiskt kan följa" },
    ],
    solution: {
      en: "Role-based apps on one platform. A matching service shows students which placements fit and explains why. Every application has a timeline, interviews are proposed and answered in the app, and placements from Arbetsförmedlingen’s Platsbanken appear next to Practify’s own, labelled with their source.",
      sv: "Rollbaserade appar på en och samma plattform. En matchningstjänst visar vilka platser som passar och förklarar varför. Varje ansökan har en tidslinje, intervjuer föreslås och besvaras i appen, och annonser från Arbetsförmedlingens Platsbanken visas bredvid Practifys egna, märkta med källa.",
    },
    journeys: [
      {
        title: { en: "Students", sv: "Studenter" },
        body: {
          en: "Build a profile, search and apply, follow each application on its timeline, answer interview proposals and keep a logbook during the placement.",
          sv: "Bygger en profil, söker och ansöker, följer varje ansökan på dess tidslinje, svarar på intervjuförslag och för loggbok under praktiken.",
        },
        shot: { id: "practify/application-timeline" },
      },
      {
        title: { en: "Employers", sv: "Arbetsgivare" },
        body: {
          en: "Publish placements once the account is reviewed, see applicants with their match explanation and propose interview times in the app.",
          sv: "Publicerar platser när kontot är granskat, ser sökande med matchningsförklaring och föreslår intervjutider i appen.",
        },
        shot: { id: "practify/employer-applicants" },
      },
      {
        title: { en: "Coordinators", sv: "Utbildningsledare" },
        body: {
          en: "Follow a class, see where each student stands and comment on logbook entries.",
          sv: "Följer en klass, ser var varje student står och kommenterar loggboksinlägg.",
        },
        shot: { id: "practify/coordinator-class" },
      },
    ],
    architecture: {
      caption: {
        en: "Simplified from the repository: four role areas in one React app, one Express API, one database.",
        sv: "Förenklad bild av kodbasen: fyra rollområden i en React-app, ett Express-API, en databas.",
      },
      lanes: [
        {
          label: { en: "Browser", sv: "Webbläsare" },
          nodes: [
            { en: "React + TypeScript (Vite)", sv: "React + TypeScript (Vite)" },
            { en: "Student, employer, coordinator and admin areas", sv: "Student-, arbetsgivar-, utbildningsledar- och adminvyer" },
            { en: "Redux Toolkit, React Router", sv: "Redux Toolkit, React Router" },
          ],
        },
        {
          label: { en: "Edge", sv: "Kant" },
          nodes: [
            { en: "Cloudflare Pages", sv: "Cloudflare Pages" },
            { en: "Pages Functions for public SEO pages and sitemap", sv: "Pages Functions för publika SEO-sidor och sitemap" },
          ],
        },
        {
          label: { en: "API (Render)", sv: "API (Render)" },
          nodes: [
            { en: "Express + TypeScript", sv: "Express + TypeScript" },
            { en: "JWT in httpOnly cookie; role and verification middleware", sv: "JWT i httpOnly-cookie; roll- och verifieringsmiddleware" },
            { en: "Matching, applications, logbook, messaging (Socket.IO)", sv: "Matchning, ansökningar, loggbok, meddelanden (Socket.IO)" },
          ],
        },
        {
          label: { en: "Data and services", sv: "Data och tjänster" },
          nodes: [
            { en: "MongoDB (Mongoose)", sv: "MongoDB (Mongoose)" },
            { en: "JobTech job ads (Platsbanken)", sv: "JobTech-annonser (Platsbanken)" },
            { en: "Cloudinary uploads, transactional email", sv: "Cloudinary-uppladdningar, transaktionsmejl" },
          ],
        },
      ],
    },
    decisions: [
      {
        title: { en: "Separate views and permissions per role", sv: "Egna vyer och behörigheter per roll" },
        body: {
          en: "Middleware checks the role and verification status on every protected route, so students, employers and coordinators only see and change what belongs to them.",
          sv: "Middleware kontrollerar roll och verifiering på varje skyddad route, så att studenter, arbetsgivare och utbildningsledare bara ser och ändrar det som är deras.",
        },
      },
      {
        title: { en: "Matching you can explain", sv: "Matchning som går att förklara" },
        body: {
          en: "Matching is deterministic: skills, programme, the LIA period and location place a placement in a tier, and the student sees the reasons. No opaque percentages.",
          sv: "Matchningen är deterministisk: kompetenser, utbildning, LIA-period och ort placerar en plats i en nivå, och studenten ser skälen. Inga svårtolkade procentsatser.",
        },
      },
      {
        title: { en: "Search without an account", sv: "Sökning utan konto" },
        body: {
          en: "Anyone can search placements; an account is only needed to apply. External Platsbanken ads sit in the same results, marked with their source.",
          sv: "Vem som helst kan söka platser; konto behövs först för att ansöka. Externa annonser från Platsbanken visas i samma resultat, märkta med källa.",
        },
      },
      {
        title: { en: "A new interface without breaking a live product", sv: "Nytt gränssnitt utan att bryta en live-produkt" },
        body: {
          en: "The second interface version shipped behind a feature flag with the first version as a fallback, and merges to main release automatically through a documented process.",
          sv: "Den andra gränssnittsversionen släpptes bakom en feature flag med den första versionen som reserv, och sammanslagningar till main släpps automatiskt enligt en dokumenterad process.",
        },
      },
    ],
    quality: {
      security: {
        en: "Role and verification checks on the API, new organisation accounts reviewed before they can publish, httpOnly cookies, rate limiting and a strict Content Security Policy on the live site.",
        sv: "Roll- och verifieringskontroller i API:t, nya organisationskonton granskas innan de kan publicera, httpOnly-cookies, begränsning av anrop och en strikt Content Security Policy på den publika sajten.",
      },
      accessibility: {
        en: "Automated axe checks for public, student and employer pages run in the Playwright suite; contrast and focus fixes are tracked as their own changes.",
        sv: "Automatiska axe-kontroller av publika sidor, student- och arbetsgivarvyer körs i Playwright-sviten; kontrast- och fokusfixar hanteras som egna ändringar.",
      },
      testing: {
        en: "Backend tests with Jest, Supertest and an in-memory MongoDB; frontend tests with Vitest and Testing Library; Playwright end-to-end and visual tests against an isolated, seeded test server. All three run in CI.",
        sv: "Backendtester med Jest, Supertest och en MongoDB i minnet; frontendtester med Vitest och Testing Library; Playwright-tester mot en isolerad testserver med testdata. Alla tre körs i CI.",
      },
      deployment: {
        en: "The React app on Cloudflare Pages, the API on Render. A merge to main deploys both.",
        sv: "React-appen på Cloudflare Pages, API:t på Render. En sammanslagning till main driftsätter båda.",
      },
    },
    contribution: {
      en: "Solo project covering the complete product lifecycle: requirements, design, full-stack architecture, implementation, automated testing, security and production deployment, followed by continued improvements after launch.",
      sv: "Soloprojekt som omfattar hela produktens utvecklingscykel: krav, design, fullstackarkitektur, implementation, automatiserad testning, säkerhet och driftsättning, följt av fortsatta förbättringar efter lanseringen.",
    },
    learned: {
      en: "Building around a problem I had myself shaped every decision. I knew where the process broke down because I had been through it as a student.",
      sv: "Att bygga kring ett problem jag själv haft styrde varje beslut. Jag visste var processen brast, eftersom jag gått igenom den som student.",
    },
  },
};

export const routinekit: Project = {
  slug: "routinekit",
  title: "RoutineKit",
  tier: "flagship",
  order: 2,
  published: true,
  categories: ["mobile"],
  statusKind: "development",
  status: {
    en: "In active development. Tested on Android emulators; not in any app store.",
    sv: "Under aktiv utveckling. Testad på Android-emulatorer; inte i någon appbutik.",
  },
  card: {
    en: "An accessibility-first mobile app for visual daily routines that works fully offline.",
    sv: "En mobilapp för visuella dagsrutiner, byggd för tillgänglighet och helt offline.",
  },
  lead: {
    en: "A day shown as pictures, one routine at a time. A caregiver plans it behind a PIN, and nothing leaves the phone.",
    sv: "Dagen visas med bilder, en rutin i taget. En stödperson planerar allt bakom en PIN-kod, och inget lämnar telefonen.",
  },
  year: "2026",
  timeline: { en: "2026, in development", sv: "2026, under utveckling" },
  role: { en: "Solo: product, design, code and tests", sv: "Ensam: produkt, design, kod och tester" },
  stack: ["React Native", "Expo", "Expo Router", "TypeScript", "SQLite (SQLCipher)", "Kotlin / Swift modules", "Vitest", "Jest", "Maestro"],
  tint: "--tint-routinekit",
  links: {},
  cover: { id: rk("current-step") },
  hero: { phones: [{ id: rk("current-step") }, { id: rk("daily-overview") }, { id: rk("staff-dashboard") }] },
  gallery: [
    { id: rk("onboarding-welcome") },
    { id: rk("onboarding-template") },
    { id: rk("current-step") },
    { id: rk("daily-overview") },
    { id: rk("staff-dashboard") },
    { id: rk("row-menu") },
    { id: rk("activity-select") },
    { id: rk("templates") },
    { id: rk("profiles") },
    { id: rk("settings-security") },
    { id: "routinekit/symbol-contact-sheet" },
  ],
  caseStudy: {
    overview: {
      en: "RoutineKit has two sides. The individual sees today as picture cards and works through each routine one step at a time. Caregivers unlock the planning mode with a PIN and manage profiles, routines, templates and the calendar.",
      sv: "RoutineKit har två sidor. Brukaren ser dagen som bildkort och går igenom varje rutin ett steg i taget. Stödpersoner låser upp planeringsläget med en PIN-kod och hanterar profiler, rutiner, mallar och kalender.",
    },
    problem: {
      en: "Many people rely on visual structure to get through the day on their own. Paper schedules are hard to keep up to date, and general-purpose apps are busy, need an account or stop working without a connection.",
      sv: "Många behöver visuell struktur för att klara dagen på egen hand. Pappersscheman är svåra att hålla uppdaterade, och vanliga appar är röriga, kräver konto eller slutar fungera utan uppkoppling.",
    },
    goals: [
      { en: "One task per screen, picture first", sv: "En uppgift per skärm, bilden först" },
      { en: "Works with no network and no account", sv: "Fungerar utan nätverk och utan konto" },
      { en: "Planning settings the individual can’t change by accident", sv: "Planeringsinställningar som brukaren inte ändrar av misstag" },
      { en: "No personal data leaves the device", sv: "Inga personuppgifter lämnar telefonen" },
    ],
    solution: {
      en: "An Expo and React Native app with Expo Router. Schedules, routines and profiles live in an on-device SQLite database, encrypted with SQLCipher on Android. The planning mode sits behind a PIN derived with PBKDF2 in native Kotlin and Swift modules, with an escalating lockout. The interface is available in Swedish and English, with guided onboarding, 57 original pictograms drawn in code and ready-made routine templates.",
      sv: "En Expo- och React Native-app med Expo Router. Scheman, rutiner och profiler ligger i en SQLite-databas i telefonen, krypterad med SQLCipher på Android. Planeringsläget ligger bakom en PIN-kod som härleds med PBKDF2 i egna moduler i Kotlin och Swift, med spärr som skärps efter felförsök. Gränssnittet finns på svenska och engelska, med guidad start, 57 egna piktogram ritade i kod och färdiga rutinmallar.",
    },
    journeys: [
      {
        title: { en: "The individual", sv: "Brukaren" },
        body: {
          en: "Opens today’s schedule, picks the current activity and works through it step by step, in one of three display modes.",
          sv: "Öppnar dagens schema, väljer aktuell aktivitet och går igenom den steg för steg, i ett av tre visningslägen.",
        },
        shot: { id: rk("current-step") },
      },
      {
        title: { en: "Caregivers", sv: "Stödpersoner" },
        body: {
          en: "Unlock the planning mode with a PIN, then plan days, edit activities with pictures, reuse templates and manage profiles.",
          sv: "Låser upp planeringsläget med en PIN-kod och planerar dagar, redigerar aktiviteter med bilder, återanvänder mallar och hanterar profiler.",
        },
        shot: { id: rk("staff-dashboard") },
      },
      {
        title: { en: "First launch", sv: "Första start" },
        body: {
          en: "A five-step onboarding chooses the language, creates the first profile and offers a ready-made schedule to start from.",
          sv: "En guidad start i fem steg väljer språk, skapar den första profilen och erbjuder ett färdigt schema att börja med.",
        },
        shot: { id: rk("onboarding-welcome") },
      },
    ],
    architecture: {
      caption: {
        en: "Everything runs on the device. There is no server and no network code.",
        sv: "Allt körs i telefonen. Det finns ingen server och ingen nätverkskod.",
      },
      lanes: [
        {
          label: { en: "Screens (Expo Router)", sv: "Skärmar (Expo Router)" },
          nodes: [
            { en: "Individual: my schedule, routine runner", sv: "Brukare: mitt schema, rutinvisning" },
            { en: "Planning: calendar, templates, profiles, history, settings", sv: "Planering: kalender, mallar, profiler, historik, inställningar" },
          ],
        },
        {
          label: { en: "Domain", sv: "Domän" },
          nodes: [
            { en: "Schedule and routine logic", sv: "Schema- och rutinlogik" },
            { en: "PIN service with lockout", sv: "PIN-tjänst med spärr" },
            { en: "Swedish and English strings", sv: "Svenska och engelska texter" },
          ],
        },
        {
          label: { en: "Native modules", sv: "Egna moduler" },
          nodes: [
            { en: "PBKDF2 key derivation (Kotlin, Swift)", sv: "PBKDF2-nyckelhärledning (Kotlin, Swift)" },
            { en: "Backup exclusion", sv: "Undantag från säkerhetskopiering" },
          ],
        },
        {
          label: { en: "Storage", sv: "Lagring" },
          nodes: [
            { en: "SQLite with versioned migrations", sv: "SQLite med versionerade migreringar" },
            { en: "SQLCipher encryption on Android", sv: "SQLCipher-kryptering på Android" },
            { en: "Secure store for secrets", sv: "Säker lagring för hemligheter" },
          ],
        },
      ],
    },
    decisions: [
      {
        title: { en: "Offline first, by design", sv: "Offline först, med avsikt" },
        body: {
          en: "There is no account and no network code. Everything is stored on the device, so the app works anywhere and nothing personal can leak to a server.",
          sv: "Det finns inget konto och ingen nätverkskod. Allt lagras i telefonen, så appen fungerar överallt och inget personligt kan läcka till en server.",
        },
      },
      {
        title: { en: "A real PIN, not a hidden button", sv: "En riktig PIN-kod, inte en gömd knapp" },
        body: {
          en: "The planning PIN is derived with PBKDF2 at 600,000 iterations in native code, with a lockout that grows after failed attempts.",
          sv: "Planeringslägets PIN-kod härleds med PBKDF2 i 600 000 iterationer i egen kod, med en spärr som växer efter felförsök.",
        },
      },
      {
        title: { en: "Pictures drawn in code", sv: "Bilder ritade i kod" },
        body: {
          en: "The 57 pictograms are original and drawn in code, so there are no licensing questions and they stay sharp at any size.",
          sv: "De 57 piktogrammen är egna och ritade i kod, så det finns inga licensfrågor och de blir skarpa i alla storlekar.",
        },
      },
      {
        title: { en: "Decisions written down", sv: "Beslut som skrivs ner" },
        body: {
          en: "Architecture decision records, a threat model and a written review at the end of every sprint.",
          sv: "Arkitekturbeslut, en hotmodell och en skriven genomgång efter varje sprint.",
        },
      },
    ],
    quality: {
      security: {
        en: "Local-only data, an encrypted database on Android, PIN-protected planning mode, data excluded from cloud backups and an erase-all option.",
        sv: "Data bara lokalt, krypterad databas på Android, PIN-skyddat planeringsläge, data undantagen från molnsäkerhetskopior och möjlighet att radera allt.",
      },
      accessibility: {
        en: "Picture support on every activity, large touch targets, one task per screen and screen-reader announcements for state changes.",
        sv: "Bildstöd på varje aktivitet, stora tryckytor, en uppgift per skärm och skärmläsarmeddelanden när något ändras.",
      },
      testing: {
        en: "Vitest unit tests and Jest component tests, plus Maestro end-to-end flows run in CI against release Android builds. The latest written review documents 331 Vitest and 83 Jest tests and all Maestro flows passing.",
        sv: "Enhetstester med Vitest och komponenttester med Jest, plus Maestro-flöden som körs i CI mot färdiga Android-byggen. Den senaste skrivna genomgången dokumenterar 331 Vitest- och 83 Jest-tester och att alla Maestro-flöden går igenom.",
      },
      deployment: {
        en: "Not published to any app store. Verified on Android emulators; iOS and physical-device testing are still to do.",
        sv: "Inte publicerad i någon appbutik. Verifierad på Android-emulatorer; iOS och test på fysiska enheter återstår.",
      },
    },
    contribution: {
      en: "Solo mobile application project covering product requirements, interaction design, application architecture, accessibility, local data persistence and automated testing.",
      sv: "Soloprojekt inom mobilutveckling med fokus på krav, interaktionsdesign, applikationsarkitektur, tillgänglighet, lokal datalagring och automatiserad testning.",
    },
  },
};

export const vowenora: Project = {
  slug: "vowenora",
  title: "Vowenora",
  serifTitle: true,
  tier: "flagship",
  order: 3,
  published: true,
  categories: ["full-stack", "saas"],
  statusKind: "development",
  status: {
    en: "In development on feature branches. Not launched.",
    sv: "Under utveckling på utvecklingsgrenar. Inte lanserad.",
  },
  card: {
    en: "A wedding platform: website, printable stationery, QR guest uploads and a private album from one wedding profile.",
    sv: "En bröllopsplattform: hemsida, trycksaker, QR-uppladdning och privat album från en och samma bröllopsprofil.",
  },
  lead: {
    en: "Couples usually piece together a website, invitations, QR codes and a photo app. Vowenora is one product for all of it, built from a written engineering handoff with ten wedding collections and its own design system.",
    sv: "Brudpar brukar pussla ihop en hemsida, inbjudningar, QR-koder och en bildapp. Vowenora är en produkt för allt det, byggd utifrån en skriven teknisk överlämning med tio bröllopskollektioner och ett eget designsystem.",
  },
  year: "2026",
  timeline: { en: "2026, in development", sv: "2026, under utveckling" },
  role: { en: "Solo: product, architecture, code and tests", sv: "Ensam: produkt, arkitektur, kod och tester" },
  stack: ["Next.js 16", "React 19", "TypeScript", "Prisma", "PostgreSQL", "Better Auth", "S3-compatible storage", "FFmpeg worker", "Vitest", "Playwright"],
  tint: "--tint-vowenora",
  links: {},
  cover: { id: "vowenora/storefront" },
  hero: { desktop: { id: "vowenora/builder" }, mobile: { id: "vowenora/site-mobile" } },
  gallery: [
    { id: "vowenora/storefront" },
    { id: "vowenora/collections" },
    { id: "vowenora/portal" },
    { id: "vowenora/builder" },
    { id: "vowenora/design-studio" },
    { id: "vowenora/qr-studio" },
    { id: "vowenora/album" },
  ],
  caseStudy: {
    overview: {
      en: "Vowenora is a Next.js application in which one shared wedding profile drives everything: a wedding website, printable stationery, QR codes and a private album. It is built in documented sprints. The foundation is merged; the later sprints are working software on feature branches that have not been merged or deployed yet.",
      sv: "Vowenora är en Next.js-applikation där en gemensam bröllopsprofil styr allt: hemsida, trycksaker, QR-koder och ett privat album. Den byggs i dokumenterade sprintar. Grunden är sammanslagen; de senare sprintarna är fungerande mjukvara på utvecklingsgrenar som ännu inte slagits samman eller driftsatts.",
    },
    problem: {
      en: "Planning a wedding online means a website from one service, invitations from another, QR codes from a third and photos scattered across guests’ phones.",
      sv: "Att planera ett bröllop på nätet innebär en hemsida från en tjänst, inbjudningar från en annan, QR-koder från en tredje och bilder utspridda i gästernas telefoner.",
    },
    goals: [
      { en: "One account for the whole wedding", sv: "Ett konto för hela bröllopet" },
      { en: "Designs good enough that couples don’t need a designer", sv: "Design som håller utan att paret behöver en designer" },
      { en: "A private album guests can add to", sv: "Ett privat album som gästerna kan bidra till" },
      { en: "A codebase that could grow into a real business", sv: "En kodbas som kan växa till ett riktigt företag" },
    ],
    solution: {
      en: "A storefront with ten wedding collections, a couple portal with a website builder, a design studio that exports print-ready PDFs and images, a QR studio, anonymous guest uploads and a private Memories album that only the couple can see.",
      sv: "En butik med tio bröllopskollektioner, en portal för paret med hemsidebyggare, en designstudio som exporterar tryckfärdiga PDF:er och bilder, en QR-studio, anonym uppladdning för gäster och ett privat minnesalbum som bara paret ser.",
    },
    whatExists: {
      working: [
        { en: "Foundation, accounts and authorisation (merged)", sv: "Grund, konton och behörighet (sammanslaget)" },
        { en: "Storefront and ten wedding collections", sv: "Butik och tio bröllopskollektioner" },
      ],
      development: [
        { en: "Website builder with publishing", sv: "Hemsidebyggare med publicering" },
        { en: "RSVP and private photo storage", sv: "OSA och privat bildlagring" },
        { en: "Design studio with PDF and image export, QR studio", sv: "Designstudio med PDF- och bildexport, QR-studio" },
        { en: "QR guest uploads with a media worker", sv: "QR-uppladdning för gäster med mediaworker" },
        { en: "Private Memories album with ZIP downloads", sv: "Privat minnesalbum med ZIP-nedladdning" },
      ],
      planned: [
        { en: "Payments and checkout", sv: "Betalning och kassa" },
        { en: "Production hosting and storage", sv: "Produktionsdrift och lagring" },
        { en: "Printed products", sv: "Tryckta produkter" },
      ],
      note: {
        en: "“Built, not yet merged” means working, tested code on feature branches, run locally with fictional data.",
        sv: "“Byggt, inte sammanslaget” betyder fungerande, testad kod på utvecklingsgrenar som körs lokalt med påhittad data.",
      },
    },
    journeys: [
      {
        title: { en: "Couples", sv: "Brudpar" },
        body: {
          en: "Choose a collection, build and publish the wedding website, design stationery and manage RSVPs from the portal.",
          sv: "Väljer en kollektion, bygger och publicerar bröllopshemsidan, formger trycksaker och hanterar OSA från portalen.",
        },
        shot: { id: "vowenora/builder" },
      },
      {
        title: { en: "Guests", sv: "Gäster" },
        body: {
          en: "Open the wedding site, scan a QR code and add photos, videos and greetings without creating an account.",
          sv: "Öppnar bröllopshemsidan, skannar en QR-kod och lägger till bilder, film och hälsningar utan att skapa konto.",
        },
        shot: { id: "vowenora/site-mobile" },
      },
      {
        title: { en: "After the wedding", sv: "Efter bröllopet" },
        body: {
          en: "The couple browses the private album, keeps favourites, reads the guestbook and downloads originals as a ZIP archive.",
          sv: "Paret går igenom det privata albumet, sparar favoriter, läser gästboken och laddar ner originalen som ett ZIP-arkiv.",
        },
        shot: { id: "vowenora/album" },
      },
    ],
    architecture: {
      caption: {
        en: "Simplified from the repository. Runs locally with Docker for PostgreSQL and S3-compatible storage.",
        sv: "Förenklad bild av kodbasen. Körs lokalt med Docker för PostgreSQL och S3-kompatibel lagring.",
      },
      lanes: [
        {
          label: { en: "Next.js app", sv: "Next.js-app" },
          nodes: [
            { en: "Storefront and collections", sv: "Butik och kollektioner" },
            { en: "Couple portal: builder, studios, RSVP, album", sv: "Portal: byggare, studior, OSA, album" },
            { en: "Public wedding sites and guest upload page", sv: "Publika bröllopssidor och uppladdningssida" },
          ],
        },
        {
          label: { en: "Server", sv: "Server" },
          nodes: [
            { en: "Better Auth sessions", sv: "Better Auth-sessioner" },
            { en: "Central project authorisation", sv: "Central behörighet per projekt" },
            { en: "PDF and image export (pdf-lib, headless Chromium)", sv: "PDF- och bildexport (pdf-lib, headless Chromium)" },
          ],
        },
        {
          label: { en: "Media worker", sv: "Mediaworker" },
          nodes: [
            { en: "Isolated process for HEIC and video (FFmpeg)", sv: "Isolerad process för HEIC och video (FFmpeg)" },
            { en: "Quarantine and malware scanning", sv: "Karantän och skanning efter skadlig kod" },
          ],
        },
        {
          label: { en: "Data", sv: "Data" },
          nodes: [
            { en: "PostgreSQL with Prisma", sv: "PostgreSQL med Prisma" },
            { en: "Private S3-compatible object storage", sv: "Privat S3-kompatibel objektlagring" },
          ],
        },
      ],
    },
    decisions: [
      {
        title: { en: "Built from a written handoff", sv: "Byggd utifrån en skriven överlämning" },
        body: {
          en: "Every feature starts from a specification and every sprint ends with a status document, so design and code stay in step.",
          sv: "Varje funktion börjar med en specifikation och varje sprint avslutas med ett statusdokument, så att design och kod går i takt.",
        },
      },
      {
        title: { en: "One profile, many products", sv: "En profil, många produkter" },
        body: {
          en: "The website, stationery and QR codes all read from the same wedding profile, so a change to a date or a name appears everywhere.",
          sv: "Hemsidan, trycksakerna och QR-koderna läser från samma bröllopsprofil, så att en ändrad tid eller ett namn syns överallt.",
        },
      },
      {
        title: { en: "Media handled outside the web server", sv: "Media hanteras utanför webbservern" },
        body: {
          en: "Guest uploads go to private storage through presigned multipart uploads, and a separate, hardened worker converts HEIC and video.",
          sv: "Gästernas uppladdningar går till privat lagring via förhandssignerade uppladdningar i delar, och en separat, härdad worker konverterar HEIC och video.",
        },
      },
      {
        title: { en: "Tests at three levels", sv: "Tester på tre nivåer" },
        body: {
          en: "Unit, integration and browser tests from the first sprint. The latest status document records 522 unit, 497 integration and 188 browser tests passing.",
          sv: "Enhets-, integrations- och webbläsartester från första sprinten. Det senaste statusdokumentet redovisar 522 enhets-, 497 integrations- och 188 webbläsartester som går igenom.",
        },
      },
    ],
    quality: {
      security: {
        en: "Server-side sessions, authorisation checked per wedding project, private object storage, anonymous guest uploads that can only add, and an isolated media worker with malware scanning.",
        sv: "Sessioner på servern, behörighet som kontrolleras per bröllopsprojekt, privat objektlagring, anonyma gästuppladdningar som bara kan lägga till och en isolerad mediaworker med skanning efter skadlig kod.",
      },
      testing: {
        en: "Vitest unit and integration tests against a real PostgreSQL database, and Playwright browser tests in Chromium.",
        sv: "Enhets- och integrationstester med Vitest mot en riktig PostgreSQL-databas, och webbläsartester med Playwright i Chromium.",
      },
      deployment: {
        en: "Not deployed. It runs locally with fictional data; production hosting, storage and payments are still to be decided and built.",
        sv: "Inte driftsatt. Den körs lokalt med påhittad data; produktionsdrift, lagring och betalning återstår att välja och bygga.",
      },
    },
    contribution: {
      en: "Solo product development project covering product requirements, user experience, SaaS architecture, full-stack implementation and automated testing.",
      sv: "Soloprojekt inom produktutveckling med fokus på krav, användarupplevelse, SaaS-arkitektur, fullstackimplementation och automatiserad testning.",
    },
  },
};
