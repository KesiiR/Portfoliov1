import type { L } from "@/lib/i18n";

export type EvidenceItem = { title: L; body: L; projects: string[] };
export type EvidenceGroup = { title: L; items: EvidenceItem[] };

/**
 * "What the work shows". Every line is backed by code that was inspected in
 * the named repositories (see the preparation report); every project slug
 * must exist and be published (enforced by tests).
 */
export const evidence: EvidenceGroup[] = [
  {
    title: { en: "Development", sv: "Utveckling" },
    items: [
      {
        title: { en: "Frontend", sv: "Frontend" },
        body: {
          en: "React and TypeScript across Practify’s role-based apps; the Next.js App Router in Vowenora and AI Job Hunter.",
          sv: "React och TypeScript i Practifys rollbaserade appar; Next.js App Router i Vowenora och AI Job Hunter.",
        },
        projects: ["practify", "vowenora", "ai-job-hunter"],
      },
      {
        title: { en: "Backend", sv: "Backend" },
        body: {
          en: "Express and TypeScript in Practify, a .NET minimal API with SignalR in checkin, NestJS in Aura Budget.",
          sv: "Express och TypeScript i Practify, ett .NET-API med SignalR i checkin, NestJS i Aura Budget.",
        },
        projects: ["practify", "checkin", "aura-budget"],
      },
      {
        title: { en: "Full-stack", sv: "Fullstack" },
        body: {
          en: "Practify end to end, on my own: data model, API, interface, tests and deployment.",
          sv: "Practify från början till slut, på egen hand: datamodell, API, gränssnitt, tester och drift.",
        },
        projects: ["practify"],
      },
      {
        title: { en: "Mobile", sv: "Mobil" },
        body: {
          en: "React Native with Expo and Expo Router: offline-first, with an encrypted on-device database.",
          sv: "React Native med Expo och Expo Router: offline först, med en krypterad databas i telefonen.",
        },
        projects: ["routinekit", "aura-budget"],
      },
    ],
  },
  {
    title: { en: "Data & Security", sv: "Data & säkerhet" },
    items: [
      {
        title: { en: "Databases", sv: "Databaser" },
        body: {
          en: "MongoDB with Mongoose, PostgreSQL with Prisma, SQLite with SQLCipher on the device, pgvector for retrieval.",
          sv: "MongoDB med Mongoose, PostgreSQL med Prisma, SQLite med SQLCipher i telefonen, pgvector för sökning.",
        },
        projects: ["practify", "vowenora", "routinekit", "technova-rag"],
      },
      {
        title: { en: "Authentication", sv: "Autentisering" },
        body: {
          en: "JWTs in httpOnly cookies in Practify, Better Auth sessions in Vowenora, ASP.NET Identity with JWT and OpenID Connect in checkin.",
          sv: "JWT i httpOnly-cookies i Practify, Better Auth-sessioner i Vowenora, ASP.NET Identity med JWT och OpenID Connect i checkin.",
        },
        projects: ["practify", "vowenora", "checkin"],
      },
      {
        title: { en: "Authorization", sv: "Behörighet" },
        body: {
          en: "Role-based access in Practify; a PIN with platform-native key derivation in front of RoutineKit’s caregiver mode.",
          sv: "Rollbaserad behörighet i Practify; en PIN-kod med plattformens nyckelhärledning framför RoutineKits personalläge.",
        },
        projects: ["practify", "routinekit"],
      },
      {
        title: { en: "Security", sv: "Säkerhet" },
        body: {
          en: "Accounts reviewed before they can publish, guests who can only add to an album, sandboxed services behind a reverse proxy.",
          sv: "Konton som granskas innan de kan publicera, gäster som bara kan lägga till i ett album, isolerade tjänster bakom en omvänd proxy.",
        },
        projects: ["practify", "wedding-memories"],
      },
    ],
  },
  {
    title: { en: "Quality & Operations", sv: "Kvalitet & drift" },
    items: [
      {
        title: { en: "Testing", sv: "Testning" },
        body: {
          en: "Unit, integration and browser tests, plus Maestro end-to-end flows on release Android builds.",
          sv: "Enhets-, integrations- och webbläsartester, plus Maestro-flöden på färdiga Android-byggen.",
        },
        projects: ["practify", "routinekit", "vowenora", "autopilot-reels"],
      },
      {
        title: { en: "Accessibility", sv: "Tillgänglighet" },
        body: {
          en: "Automated axe checks in Practify’s browser tests; picture-first screens and screen-reader announcements in RoutineKit.",
          sv: "Automatiska axe-kontroller i Practifys webbläsartester; bildbaserade vyer och skärmläsarmeddelanden i RoutineKit.",
        },
        projects: ["practify", "routinekit"],
      },
      {
        title: { en: "Deployment", sv: "Drift" },
        body: {
          en: "Cloudflare Pages and Render with release on merge; systemd services behind Caddy on a small VPS.",
          sv: "Cloudflare Pages och Render med release vid sammanslagning; systemd-tjänster bakom Caddy på en liten VPS.",
        },
        projects: ["practify", "wedding-memories", "autopilot-reels"],
      },
      {
        title: { en: "Documentation", sv: "Dokumentation" },
        body: {
          en: "Architecture decision records in RoutineKit and checkin, a written review after every sprint, and a full engineering handoff behind Vowenora.",
          sv: "Arkitekturbeslut i RoutineKit och checkin, en skriven genomgång efter varje sprint och en fullständig teknisk överlämning bakom Vowenora.",
        },
        projects: ["routinekit", "checkin", "vowenora"],
      },
    ],
  },
  {
    title: { en: "Product & AI", sv: "Produkt & AI" },
    items: [
      {
        title: { en: "AI integration", sv: "AI-integration" },
        body: {
          en: "Retrieval with pgvector and a local model; consent-gated AI with budget caps and fact checks; generation behind a spend gate.",
          sv: "Sökning med pgvector och en lokal modell; AI bakom samtycke med budgettak och faktakontroll; generering bakom en kostnadsspärr.",
        },
        projects: ["technova-rag", "ai-job-hunter", "autopilot-reels"],
      },
      {
        title: { en: "Automation", sv: "Automation" },
        body: {
          en: "Scheduled job discovery from public sources; a queued video pipeline with quality checks and publishing.",
          sv: "Schemalagd jobbsökning från öppna källor; en köad videopipeline med kvalitetskontroll och publicering.",
        },
        projects: ["ai-job-hunter", "autopilot-reels"],
      },
      {
        title: { en: "Product development", sv: "Produktutveckling" },
        body: {
          en: "From a problem in my own LIA to a live product on its second interface version.",
          sv: "Från ett problem i min egen LIA till en live-produkt i sin andra gränssnittsversion.",
        },
        projects: ["practify"],
      },
      {
        title: { en: "Design systems", sv: "Designsystem" },
        body: {
          en: "Vowenora’s own design system, shared by ten wedding collections.",
          sv: "Vowenoras eget designsystem, som delas av tio bröllopskollektioner.",
        },
        projects: ["vowenora"],
      },
    ],
  },
];
