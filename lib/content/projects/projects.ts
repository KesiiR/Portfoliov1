import type { Project } from "../types";

export const weddingMemories: Project = {
  slug: "wedding-memories",
  title: "Wedding Memories",
  tier: "project",
  order: 5,
  homepage: true,
  published: true,
  categories: ["full-stack"],
  statusKind: "live",
  status: {
    en: "Deployed for a wedding. Private, so not linked here.",
    sv: "Driftsatt för ett bröllop. Privat, därför inte länkad här.",
  },
  card: {
    en: "A custom-built private photo and video sharing application developed for a wedding.",
    sv: "En specialbyggd, privat app för att dela bilder och film, utvecklad för ett bröllop.",
  },
  lead: {
    en: "Guests scan a QR code and upload photos and video straight from their phones. Only the couple can see the album.",
    sv: "Gästerna skannar en QR-kod och laddar upp bilder och film direkt från mobilen. Bara paret kan se albumet.",
  },
  year: "2026",
  timeline: { en: "2026", sv: "2026" },
  role: { en: "Solo: design, code, tests and deployment", sv: "Ensam: design, kod, tester och drift" },
  stack: ["Node.js", "Express 5", "JavaScript", "sharp", "heic-convert", "FFmpeg", "Caddy", "systemd", "Playwright"],
  tint: "--tint-wedding",
  links: {},
  cover: { id: "wedding-memories/cover" },
  gallery: [
    { id: "wedding-memories/landing" },
    { id: "wedding-memories/cover" },
    { id: "wedding-memories/album" },
    { id: "wedding-memories/admin" },
    { id: "wedding-memories/messages" },
  ],
  caseStudy: {
    problem: {
      en: "After a wedding, the photos end up spread across dozens of guests’ phones, and big phone videos fail to upload over patchy venue Wi-Fi.",
      sv: "Efter ett bröllop ligger bilderna utspridda i dussintals gästers telefoner, och stora mobilvideor går inte att ladda upp över ett ostadigt wifi.",
    },
    solution: {
      en: "Guests scan a QR code at the venue and upload from the browser, with no account and no app. Uploads are chunked and resumable, so a dropped connection picks up where it stopped. The couple sign in to a private album, read the guestbook and download originals as ZIP files. Guests can only add.",
      sv: "Gästerna skannar en QR-kod på plats och laddar upp i webbläsaren, utan konto och utan app. Uppladdningen sker i delar och kan återupptas, så ett avbrott fortsätter där det slutade. Paret loggar in i ett privat album, läser gästboken och laddar ner originalen som ZIP-filer. Gästerna kan bara lägga till.",
    },
    contribution: {
      en: "Solo project covering product design, full-stack implementation, media uploads, privacy controls, testing and server deployment.",
      sv: "Soloprojekt som omfattar produktdesign, fullstackimplementation, medieuppladdning, integritetskontroller, testning och driftsättning på server.",
    },
    highlights: [
      {
        en: "Resumable, chunked upload protocol: the server-side offset is the size of the partial file, and a client key makes retries idempotent",
        sv: "Uppladdning i delar som kan återupptas: serverns position är storleken på den halvfärdiga filen, och en klientnyckel gör omförsök idempotenta",
      },
      {
        en: "HEIC photos converted in a worker thread with a timeout and size cap; sharp builds thumbnails, FFmpeg grabs video posters",
        sv: "HEIC-bilder konverteras i en egen tråd med tidsgräns och storleksgräns; sharp skapar miniatyrer och FFmpeg tar fram stillbilder ur filmer",
      },
      {
        en: "Deliberately simple storage: files on disk and one JSON metadata file written atomically, no database",
        sv: "Medvetet enkel lagring: filer på disk och en JSON-fil med metadata som skrivs atomiskt, ingen databas",
      },
      {
        en: "Separate admin accounts with scrypt-hashed passwords and revocable server-side sessions; guests get write-only sessions",
        sv: "Egna administratörskonton med scrypt-hashade lösenord och sessioner som kan återkallas; gäster får sessioner som bara kan skriva",
      },
      {
        en: "Runs as a sandboxed systemd service behind Caddy, with scripted backups and restore",
        sv: "Körs som en isolerad systemd-tjänst bakom Caddy, med skriptad säkerhetskopiering och återställning",
      },
      {
        en: "API tests with node:test and Playwright tests on desktop Chromium and emulated Android and iPhone browsers, including axe checks",
        sv: "API-tester med node:test och Playwright-tester i Chromium och emulerade Android- och iPhone-webbläsare, inklusive axe-kontroller",
      },
    ],
  },
  internal: [
    "Every screenshot uses a fictional couple and synthetic media; names, dates, domain and cookie names are anonymised.",
  ],
};

export const aiJobHunter: Project = {
  slug: "ai-job-hunter",
  title: "AI Job Hunter",
  tier: "project",
  order: 6,
  homepage: true,
  published: true,
  categories: ["ai-automation", "full-stack"],
  statusKind: "live",
  status: {
    en: "In private use on my own server. Not public.",
    sv: "I privat användning på min egen server. Inte publik.",
  },
  card: {
    en: "A personal job-search assistant: finds and ranks listings, tracks applications and tailors CVs in Swedish and English.",
    sv: "En personlig jobbsökarassistent: hittar och rangordnar annonser, följer ansökningar och anpassar CV på svenska och engelska.",
  },
  lead: {
    en: "Job hunting means checking many sites and tracking every application by hand. This collects listings automatically, ranks them by fit and keeps every application in one place.",
    sv: "Att söka jobb innebär att bevaka många sajter och hålla koll på varje ansökan för hand. Det här samlar annonser automatiskt, rangordnar dem efter passform och håller alla ansökningar på ett ställe.",
  },
  year: "2026",
  timeline: { en: "2026", sv: "2026" },
  role: { en: "Solo, with an AI-assisted engineering workflow", sv: "Ensam, med ett AI-assisterat arbetssätt" },
  stack: ["Next.js 15", "React 19", "TypeScript", "Prisma", "PostgreSQL", "node-cron", "Tailwind CSS", "Playwright"],
  tint: "--tint-jobhunter",
  links: {},
  cover: { id: "ai-job-hunter/cover" },
  gallery: [
    { id: "ai-job-hunter/cover" },
    { id: "ai-job-hunter/job-detail" },
    { id: "ai-job-hunter/cv" },
    { id: "ai-job-hunter/settings" },
  ],
  caseStudy: {
    problem: {
      en: "Job hunting in Sweden means watching Platsbanken, company career pages and remote job boards, then tailoring a CV for every application and keeping track of what was sent where.",
      sv: "Att söka jobb i Sverige innebär att bevaka Platsbanken, företagens karriärsidor och jobbsajter för distansjobb, anpassa CV:t för varje ansökan och hålla reda på vad som skickats vart.",
    },
    solution: {
      en: "A worker collects listings on a schedule from JobTech/Platsbanken, applicant-tracking feeds and remote boards, removes duplicates and scores each one 0–100 with a deterministic matcher. Applications move through clear stages and are always submitted by hand; nothing is sent automatically. CVs are tailored in the original template, in Swedish or English.",
      sv: "En worker hämtar annonser enligt schema från JobTech/Platsbanken, rekryteringssystemens flöden och jobbsajter för distansjobb, tar bort dubbletter och ger varje annons 0–100 poäng med en deterministisk matchning. Ansökningar flyttas genom tydliga steg och skickas alltid in för hand; inget skickas automatiskt. CV anpassas i originalmallen, på svenska eller engelska.",
    },
    contribution: {
      en: "Solo automation project developed with an AI-assisted engineering workflow. I defined the requirements and privacy rules, directed the architecture and implementation, and reviewed and tested the resulting workflows.",
      sv: "Soloprojekt inom automation, utvecklat med ett AI-assisterat arbetssätt. Jag definierade kraven och integritetsreglerna, styrde arkitekturen och implementationen samt granskade och testade arbetsflödena.",
    },
    highlights: [
      {
        en: "AI is off by default: a free mock provider is the default, and a real model needs a server switch, a paid-use switch and the user’s own opt-in",
        sv: "AI är avstängt som standard: en gratis attrapp är förval, och en riktig modell kräver en serverinställning, en inställning för betald användning och användarens eget samtycke",
      },
      {
        en: "Daily, monthly and per-request budgets enforced before any AI call; every output validated with Zod and checked against confirmed profile facts",
        sv: "Budgetar per dag, månad och anrop kontrolleras före varje AI-anrop; allt som kommer tillbaka valideras med Zod och jämförs mot bekräftade profiluppgifter",
      },
      {
        en: "CV import from PDF and Word, tailoring that keeps the original design, and one approved translation to an English master CV",
        sv: "CV-import från PDF och Word, anpassning som behåller originaldesignen och en godkänd översättning till ett engelskt grund-CV",
      },
      {
        en: "Unit and integration tests against a real PostgreSQL database, plus Playwright end-to-end tests in Chromium and iPhone WebKit",
        sv: "Enhets- och integrationstester mot en riktig PostgreSQL-databas, plus Playwright-tester i Chromium och iPhone WebKit",
      },
    ],
  },
  internal: [
    "Screenshots use the repository's synthetic fixture data and fixture job sources only.",
  ],
};

export const auraBudget: Project = {
  slug: "aura-budget",
  title: "Aura Budget",
  tier: "project",
  order: 7,
  homepage: true,
  published: true,
  categories: ["mobile", "full-stack"],
  statusKind: "development",
  status: {
    en: "Working in demo mode with a mock bank. Not deployed.",
    sv: "Fungerar i demoläge med en låtsasbank. Inte driftsatt.",
  },
  card: {
    en: "A budgeting app for phones: budgets, goals and merchant rules on a shared, tested finance engine.",
    sv: "En budgetapp för mobilen: budgetar, sparmål och butiksregler ovanpå en gemensam, testad ekonomimotor.",
  },
  lead: {
    en: "A mobile budgeting app and its API, built as one workspace so the app and the server share the same finance rules and contracts.",
    sv: "En budgetapp för mobilen och dess API, byggda i samma kodbas så att appen och servern delar samma ekonomiregler och kontrakt.",
  },
  year: "2026",
  timeline: { en: "2026", sv: "2026" },
  role: { en: "Solo, with an AI-assisted engineering workflow", sv: "Ensam, med ett AI-assisterat arbetssätt" },
  stack: ["Expo", "React Native", "Expo Router", "TypeScript", "NestJS", "Prisma", "PostgreSQL", "Zod", "Vitest"],
  tint: "--tint-aura",
  links: {},
  cover: { id: "aura-budget/cover" },
  gallery: [
    { id: "aura-budget/cover" },
    { id: "aura-budget/budget" },
    { id: "aura-budget/goals" },
    { id: "aura-budget/activity" },
    { id: "aura-budget/merchant-rule-offer" },
    { id: "aura-budget/monthly-report" },
  ],
  caseStudy: {
    problem: {
      en: "Budget apps either need a bank connection before they show anything, or keep the money logic in the app where it can drift from the server.",
      sv: "Budgetappar kräver antingen en bankkoppling innan de visar något, eller har ekonomilogiken i appen där den kan glida isär från servern.",
    },
    solution: {
      en: "An Expo app and a NestJS API in one npm workspace. A shared finance package holds the calculations and a shared contracts package holds the API types, so both sides agree. A demo mode with a mock bank makes the whole app usable without real financial data.",
      sv: "En Expo-app och ett NestJS-API i samma npm-workspace. Ett gemensamt ekonomipaket innehåller beräkningarna och ett gemensamt kontraktspaket API-typerna, så att båda sidor är överens. Ett demoläge med en låtsasbank gör hela appen användbar utan riktig ekonomisk data.",
    },
    contribution: {
      en: "Solo mobile application project developed with an AI-assisted engineering workflow, covering product requirements, application architecture, implementation review, automated testing and continuous integration.",
      sv: "Soloprojekt inom mobilutveckling, utvecklat med ett AI-assisterat arbetssätt, med fokus på produktkrav, applikationsarkitektur, granskning av implementationen, automatiserad testning och kontinuerlig integration.",
    },
    highlights: [
      {
        en: "Shared finance engine and API contracts used by both the app and the server",
        sv: "Gemensam ekonomimotor och API-kontrakt som används av både app och server",
      },
      {
        en: "Authentication with refresh tokens and revocation; passwords hashed with argon2",
        sv: "Inloggning med förnyelsetoken och återkallning; lösenord hashade med argon2",
      },
      {
        en: "Budgets, savings goals and rules that categorise merchants automatically",
        sv: "Budgetar, sparmål och regler som kategoriserar butiker automatiskt",
      },
      {
        en: "CI runs type checks, lint, unit tests, integration tests against real PostgreSQL and a production bundle check on every pull request",
        sv: "CI kör typkontroll, lint, enhetstester, integrationstester mot riktig PostgreSQL och en kontroll av produktionsbygget för varje pull request",
      },
    ],
  },
  internal: ["Verified by running locally against PostgreSQL with the repository seed: 531 unit tests passed (finance, contracts, app); server integration tests not run. 6 initial commits authored by Claude; agent roles documented in the repo."],
};

export const checkin: Project = {
  slug: "checkin",
  title: "checkin",
  tier: "project",
  order: 8,
  homepage: true,
  published: true,
  categories: ["full-stack"],
  statusKind: "development",
  status: {
    en: "Working prototype with self-hosting docs. Not deployed.",
    sv: "Fungerande prototyp med dokumentation för egen drift. Inte driftsatt.",
  },
  card: {
    en: "A privacy-first, real-time field tool for youth outreach teams, built in .NET and React.",
    sv: "Ett integritetsfokuserat fältverktyg i realtid för uppsökande ungdomsteam, byggt i .NET och React.",
  },
  lead: {
    en: "Outreach workers need to know where their colleagues are and that everyone is safe, without turning the tool into surveillance of the young people they meet.",
    sv: "Fältarbetare behöver veta var kollegorna är och att alla är trygga, utan att verktyget blir övervakning av de unga de möter.",
  },
  year: "2026",
  timeline: { en: "2026", sv: "2026" },
  role: { en: "Solo, partly AI-assisted", sv: "Ensam, delvis AI-assisterat" },
  stack: [".NET", "ASP.NET Core minimal API", "EF Core", "PostgreSQL", "SignalR", "React 19", "Vite", "PWA", "MapLibre", "xUnit"],
  tint: "--tint-checkin",
  links: {},
  cover: { id: "checkin/cover" },
  gallery: [
    { id: "checkin/cover" },
    { id: "checkin/place-list" },
    { id: "checkin/place-detail" },
    { id: "checkin/realtime-teammate-checkin" },
    { id: "checkin/more-team" },
    { id: "checkin/report-desktop" },
  ],
  caseStudy: {
    problem: {
      en: "I have worked as a youth recreation leader. Teams in the field coordinate by phone and group chats, and nobody has a calm overview of who is where.",
      sv: "Jag har arbetat som fritidsledare. Team i fält samordnar sig via telefon och gruppchattar, och ingen har en lugn överblick över vem som är var.",
    },
    solution: {
      en: "A progressive web app with a map of the team’s places. Team members check in and out, and everyone else sees it live over SignalR; coordinators get a report view. Push notifications are supported. Privacy decisions are written down as architecture decision records.",
      sv: "En progressiv webbapp med en karta över teamets platser. Teammedlemmar checkar in och ut, och alla andra ser det direkt via SignalR; samordnare får en rapportvy. Pushnotiser stöds. Integritetsbesluten är nedskrivna som arkitekturbeslut.",
    },
    contribution: {
      en: "Solo project based on my own outreach experience. I defined the product requirements and made the architecture and privacy decisions documented in the ADRs. Development included AI-assisted workflows, implementation review and testing.",
      sv: "Soloprojekt baserat på min egen erfarenhet av uppsökande arbete. Jag definierade produktkraven och fattade de arkitektur- och integritetsbeslut som är dokumenterade i ADR:erna. Utvecklingen omfattade AI-assisterade arbetsflöden, granskning av implementationen och testning.",
    },
    highlights: [
      {
        en: ".NET minimal API with EF Core and PostgreSQL, ASP.NET Identity with JWT and OpenID Connect",
        sv: ".NET minimal API med EF Core och PostgreSQL, ASP.NET Identity med JWT och OpenID Connect",
      },
      {
        en: "Real-time team status with SignalR, and Web Push notifications",
        sv: "Teamstatus i realtid med SignalR och Web Push-notiser",
      },
      {
        en: "23 architecture decision records covering privacy, data retention and the optional assistant",
        sv: "23 arkitekturbeslut om bland annat integritet, gallring och den valfria assistenten",
      },
      {
        en: "About 120 xUnit tests for the API and Vitest tests for the client, both run in CI; a self-hosting guide with Docker and Caddy",
        sv: "Omkring 120 xUnit-tester för API:t och Vitest-tester för klienten, båda körs i CI; en guide för egen drift med Docker och Caddy",
      },
    ],
  },
  internal: ["Verified by running locally (.NET 10, PostgreSQL, demo seed). Vitest 34/34 passed; xUnit not run locally (blocked by Windows application control). 15 of 88 commits carry an AI co-author trailer."],
};

export const technova: Project = {
  slug: "technova-rag",
  title: "TechNova RAG Chatbot",
  tier: "project",
  order: 9,
  homepage: true,
  published: true,
  categories: ["ai-automation"],
  statusKind: "completed",
  status: {
    en: "Completed course project, 2025. Runs locally; not deployed.",
    sv: "Avslutat kursprojekt, 2025. Körs lokalt; inte driftsatt.",
  },
  card: {
    en: "A support chatbot that answers from a company’s own FAQ and cites the passages it used.",
    sv: "En supportchattbot som svarar utifrån företagets egen FAQ och hänvisar till avsnitten den använde.",
  },
  lead: {
    en: "A course brief: a support bot for a fictional company that answers from its own documentation instead of guessing.",
    sv: "Ett kursuppdrag: en supportbot för ett påhittat företag som svarar utifrån företagets egen dokumentation i stället för att gissa.",
  },
  year: "2025",
  timeline: { en: "2025", sv: "2025" },
  role: { en: "Solo course project", sv: "Soloprojekt i en kurs" },
  stack: ["Node.js", "Express", "LangChain.js", "Ollama (llama3.1:8b)", "Supabase pgvector", "React", "Vite"],
  tint: "--tint-technova",
  links: { repo: { href: "https://github.com/KesiiR/kundtjanstbot-technova", label: "GitHub" } },
  cover: { id: "technova-rag/chat-ui" },
  gallery: [{ id: "technova-rag/chat-ui" }],
  caseStudy: {
    problem: {
      en: "A language model on its own will happily invent answers about a company it knows nothing about.",
      sv: "En språkmodell på egen hand hittar gärna på svar om ett företag den inte vet något om.",
    },
    solution: {
      en: "The company FAQ is split into 500-character chunks with a 50-character overlap, embedded with a local Ollama model and stored in a Supabase pgvector table. Each question is first rewritten into a standalone question using the conversation so far, then a multi-query retriever asks three rephrasings and fetches the four closest chunks for each. The chunks are numbered and sent with the question to a local model, which is instructed to answer only from them and to cite their numbers.",
      sv: "Företagets FAQ delas i bitar om 500 tecken med 50 teckens överlapp, görs om till vektorer med en lokal Ollama-modell och lagras i en Supabase-tabell med pgvector. Varje fråga skrivs först om till en fristående fråga utifrån samtalet, sedan ställer en multi-query-retriever tre omformuleringar och hämtar de fyra närmaste bitarna för varje. Bitarna numreras och skickas med frågan till en lokal modell, som instrueras att bara svara utifrån dem och ange deras nummer.",
    },
    architecture: {
      caption: {
        en: "Drawn from the repository: one Express server, one LangChain chain, a local model and a vector table.",
        sv: "Ritad utifrån kodbasen: en Express-server, en LangChain-kedja, en lokal modell och en vektortabell.",
      },
      lanes: [
        {
          label: { en: "Indexing (seed script)", sv: "Indexering (seed-skript)" },
          nodes: [
            { en: "FAQ text split 500/50", sv: "FAQ-text delad 500/50" },
            { en: "Ollama embeddings", sv: "Ollama-embeddings" },
            { en: "Supabase pgvector table", sv: "Supabase-tabell med pgvector" },
          ],
        },
        {
          label: { en: "Question", sv: "Fråga" },
          nodes: [
            { en: "React chat → Express /api", sv: "React-chatt → Express /api" },
            { en: "Rewrite to a standalone question", sv: "Omskrivning till fristående fråga" },
          ],
        },
        {
          label: { en: "Retrieval", sv: "Hämtning" },
          nodes: [
            { en: "Multi-query retriever, 3 rephrasings", sv: "Multi-query-retriever, 3 omformuleringar" },
            { en: "Top 4 chunks each, numbered", sv: "4 närmaste bitar per fråga, numrerade" },
          ],
        },
        {
          label: { en: "Answer", sv: "Svar" },
          nodes: [
            { en: "Local llama3.1:8b, temperature 0.3", sv: "Lokal llama3.1:8b, temperatur 0,3" },
            { en: "Answer with source numbers", sv: "Svar med källnummer" },
          ],
        },
      ],
    },
    contribution: {
      en: "Solo course project covering document indexing, retrieval-augmented generation, prompt rules, source references and the React chat interface.",
      sv: "Soloprojekt i en AI-kurs som omfattar dokumentindexering, retrieval-augmented generation, promptregler, källhänvisningar och chattgränssnittet i React.",
    },
    highlights: [
      {
        en: "Retrieval-augmented generation with a local model, so no company data leaves the machine",
        sv: "Retrieval-augmented generation med en lokal modell, så att ingen företagsdata lämnar datorn",
      },
      {
        en: "Questions rewritten using the conversation history before retrieval",
        sv: "Frågor skrivs om utifrån samtalshistoriken innan sökningen",
      },
      {
        en: "Multi-query retrieval to catch passages a single phrasing would miss",
        sv: "Sökning med flera omformuleringar för att hitta avsnitt en enda formulering missar",
      },
      {
        en: "Answers cite the numbered passages they are based on; questions outside the company’s domain are declined by the prompt rules",
        sv: "Svaren hänvisar till de numrerade avsnitt de bygger på; frågor utanför företagets område avböjs enligt promptens regler",
      },
    ],
    learned: {
      en: "Conversation memory in this version is a single shared buffer, which is fine for a course demo but would need to become per-session before real use.",
      sv: "Samtalsminnet i den här versionen är en enda delad buffert, vilket räcker för en kursdemo men skulle behöva bli per session innan riktig användning.",
    },
  },
};

export const zenbu: Project = {
  internal: [
    "Screenshots ran the original main branch locally; a small local proxy reproduced the Vercel /api routing and normalised double-slash API paths (a bug on main). Menu data recovered from the repository's history.",
  ],
  slug: "zenbu",
  title: "Zenbu",
  tier: "project",
  order: 10,
  published: true,
  retired: true,
  categories: ["full-stack", "team"],
  statusKind: "completed",
  status: {
    en: "Completed school project in a team of four, 2025. No longer running.",
    sv: "Avslutat skolprojekt i ett team på fyra, 2025. Körs inte längre.",
  },
  card: {
    en: "A takeaway app where you build your own bowl, with an admin view for handling orders. Built in a team of four.",
    sv: "En take away-app där du bygger din egen bowl, med en adminvy för beställningar. Byggd i ett team på fyra.",
  },
  lead: {
    en: "A school brief: an Asian fusion takeaway app built around a build-your-own-bowl concept. I owned the authentication and much of the backend.",
    sv: "Ett skoluppdrag: en take away-app för asiatisk fusion byggd kring att bygga sin egen bowl. Jag ansvarade för inloggningen och mycket av backend.",
  },
  year: "2025",
  timeline: { en: "Nov to Dec 2025", sv: "nov till dec 2025" },
  role: { en: "Team of four", sv: "Team på fyra" },
  stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Zustand", "Node.js", "Express", "MongoDB", "JWT"],
  tint: "--tint-zenbu",
  links: { repo: { href: "https://github.com/Zenbu-s-Org/Zenbu", label: "GitHub" } },
  cover: { id: "zenbu/cover" },
  gallery: [{ id: "zenbu/cover" }, { id: "zenbu/cart" }, { id: "zenbu/mobile" }, { id: "zenbu/staff-orders" }, { id: "zenbu/staff-order-detail" }],
  caseStudy: {
    problem: {
      en: "A school brief: a takeaway ordering app with a build-your-own-bowl concept, a customer flow and a view for the staff who prepare the orders.",
      sv: "Ett skoluppdrag: en app för take away-beställningar där kunden bygger sin egen bowl, med ett kundflöde och en vy för personalen som lagar beställningarna.",
    },
    solution: {
      en: "Customers build a bowl from a base, protein, vegetables and sauce, see the cart total update, then order and follow the order. Admins log in to a separate area to move orders through pending, preparing, ready and completed, and to manage the menu and inventory.",
      sv: "Kunden bygger en bowl av bas, protein, grönsaker och sås, ser varukorgens summa uppdateras, beställer och följer sedan beställningen. Administratörer loggar in i en egen del för att flytta beställningar mellan väntande, tillagas, klar och slutförd, och för att hantera meny och lager.",
    },
    contribution: {
      en: "62 of the team’s 277 commits and 22 pull requests. I built the authentication with JWTs in httpOnly cookies, the user, menu and order schemas and routes, validation and the global error handler, plus the login and registration pages, the auth store, the user dashboard and the order confirmation with cancel and edit. Teammates built the bowl builder, the admin area and the deployment.",
      sv: "62 av teamets 277 commits och 22 pull requests. Jag byggde inloggningen med JWT i httpOnly-cookies, scheman och routes för användare, meny och beställningar, validering och den globala felhanteringen, plus inloggnings- och registreringssidorna, auth-storen, användarpanelen och orderbekräftelsen med avbokning och ändring. Teamkamraterna byggde bowl-byggaren, adminytan och driftsättningen.",
    },
    highlights: [
      {
        en: "JWTs kept in httpOnly cookies instead of localStorage, out of reach of page scripts",
        sv: "JWT i httpOnly-cookies i stället för localStorage, utom räckhåll för sidans skript",
      },
      {
        en: "A cookie-only auth refactor and the cross-site cookie settings needed for a split frontend and API",
        sv: "En omskrivning till inloggning enbart via cookies och de cookieinställningar som krävs när frontend och API ligger på olika domäner",
      },
      {
        en: "Zustand for client state, chosen for its small API",
        sv: "Zustand för klientens state, valt för sitt lilla API",
      },
      {
        en: "Work split across four people through pull requests on a shared repository",
        sv: "Arbetet fördelat på fyra personer genom pull requests i ett gemensamt kodförråd",
      },
    ],
  },
};
