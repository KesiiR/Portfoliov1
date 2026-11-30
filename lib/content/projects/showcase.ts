import type { Project } from "../types";

/**
 * AutopilotReels — engineering deep dive. Facts from the repository's own
 * code and phase log (PHASES.md). Channel names, handles, hosting details and
 * the private repository are deliberately left out.
 */
export const autopilotReels: Project = {
  slug: "autopilot-reels",
  title: "AutopilotReels",
  tier: "showcase",
  order: 4,
  homepage: true,
  published: true,
  categories: ["ai-automation", "full-stack"],
  statusKind: "live",
  status: {
    en: "Running privately on a small server. Publishes through the official YouTube and Instagram APIs.",
    sv: "Körs privat på en liten server. Publicerar via YouTubes och Instagrams officiella API:er.",
  },
  card: {
    en: "An autonomous pipeline that researches, scripts, renders, checks and publishes short-form video on a schedule.",
    sv: "En självgående pipeline som researchar, skriver, renderar, kontrollerar och publicerar korta videor enligt schema.",
  },
  lead: {
    en: "Configure a series once, and a durable job system takes each episode from story research to a checked, published short video, with a hard cap on what any episode may cost.",
    sv: "Ställ in en serie en gång, så tar ett robust jobbsystem varje avsnitt från research till en kontrollerad, publicerad kort video, med ett hårt tak för vad ett avsnitt får kosta.",
  },
  year: "2026",
  timeline: { en: "2026, in use", sv: "2026, i drift" },
  role: {
    en: "Solo, with an AI-assisted engineering workflow",
    sv: "Ensam, med ett AI-assisterat arbetssätt",
  },
  stack: ["Next.js 15", "React 19", "TypeScript", "Prisma", "PostgreSQL", "pg-boss", "FFmpeg", "Zod", "Vitest"],
  tint: "--tint-reels",
  links: {},
  cover: { id: "autopilot-reels/cover" },
  hero: { desktop: { id: "autopilot-reels/cover" } },
  gallery: [
    { id: "autopilot-reels/cover" },
    { id: "autopilot-reels/workflow" },
    { id: "autopilot-reels/preview" },
    { id: "autopilot-reels/series" },
    { id: "autopilot-reels/calendar" },
  ],
  caseStudy: {
    overview: {
      en: "AutopilotReels is a single-operator web app and a long-running worker. The operator sets up a series once: its topic, visual style, voice, captions, publishing accounts and schedule. From then on the system creates one video per slot, checks it, and publishes it when the slot comes round.",
      sv: "AutopilotReels är en webbapp för en operatör och en worker som körs hela tiden. Operatören ställer in en serie en gång: ämne, bildstil, röst, textning, publiceringskonton och schema. Därefter skapar systemet en video per tidslucka, kontrollerar den och publicerar den när det är dags.",
    },
    problem: {
      en: "Making short-form video by hand is a long chain of repetitive steps: find a story, check it, write it, draw it, voice it, caption it, cut it, check it, upload it twice. Every step can fail, and AI services cost money every time they are called.",
      sv: "Att göra korta videor för hand är en lång kedja av upprepade steg: hitta en berättelse, kontrollera den, skriva, illustrera, läsa in, texta, klippa, granska och ladda upp två gånger. Varje steg kan gå fel, och AI-tjänster kostar pengar varje gång de anropas.",
    },
    goals: [
      { en: "Every step resumable after a crash or restart", sv: "Varje steg ska kunna återupptas efter krasch eller omstart" },
      { en: "Never spend money by accident", sv: "Aldrig spendera pengar av misstag" },
      { en: "Nothing published that failed a quality check", sv: "Inget publiceras som inte klarat kvalitetskontrollen" },
      { en: "Never publish the same video twice", sv: "Aldrig publicera samma video två gånger" },
    ],
    solution: {
      en: "A state machine moves each video through discovery, research, script, storyboard, images, voice, captions, render, quality check and packaging. Each step is one job on a PostgreSQL-backed queue; it is retried a bounded number of times and otherwise blocked with a stored reason. Publishing then runs per platform, so one platform can succeed while the other is retried.",
      sv: "En tillståndsmaskin flyttar varje video genom upptäckt, research, manus, storyboard, bilder, röst, textning, rendering, kvalitetskontroll och paketering. Varje steg är ett jobb i en kö som lagras i PostgreSQL; det försöks ett begränsat antal gånger och blockeras annars med ett sparat skäl. Publiceringen körs sedan per plattform, så att en plattform kan lyckas medan den andra försöks igen.",
    },
    journeys: [
      {
        title: { en: "Configure a series", sv: "Ställ in en serie" },
        body: {
          en: "Content rules, art style, voice and captions, publishing accounts and the posting schedule, in one settings screen.",
          sv: "Innehållsregler, bildstil, röst och textning, publiceringskonton och schema, i en och samma inställningsvy.",
        },
        shot: { id: "autopilot-reels/series" },
      },
      {
        title: { en: "Watch the pipeline", sv: "Följ pipelinen" },
        body: {
          en: "The control centre shows what needs attention, progress per video and the next publishing slot. Every step of every attempt is recorded.",
          sv: "Kontrollpanelen visar vad som behöver åtgärdas, hur långt varje video kommit och nästa publicering. Varje steg i varje försök loggas.",
        },
        shot: { id: "autopilot-reels/workflow" },
      },
      {
        title: { en: "Review the package", sv: "Granska paketet" },
        body: {
          en: "Each finished video has a 9:16 preview, its frozen configuration and an editor for title, description and tags.",
          sv: "Varje färdig video har en förhandsvisning i 9:16, sin frysta konfiguration och en redigerare för titel, beskrivning och taggar.",
        },
        shot: { id: "autopilot-reels/preview" },
      },
    ],
    architecture: {
      caption: {
        en: "Two processes from one codebase. All AI providers sit behind one switch with deterministic fakes as the default.",
        sv: "Två processer från en kodbas. Alla AI-leverantörer ligger bakom en växel där deterministiska attrapper är förval.",
      },
      lanes: [
        {
          label: { en: "Web (Next.js)", sv: "Webb (Next.js)" },
          nodes: [
            { en: "Control centre, series, videos, calendar", sv: "Kontrollpanel, serier, videor, kalender" },
            { en: "OAuth connections for YouTube and Instagram", sv: "OAuth-kopplingar för YouTube och Instagram" },
          ],
        },
        {
          label: { en: "Worker", sv: "Worker" },
          nodes: [
            { en: "Scheduler tick every minute", sv: "Schemaläggare varje minut" },
            { en: "One pipeline step per job, bounded retries", sv: "Ett pipelinesteg per jobb, begränsade omförsök" },
            { en: "Spend gate and per-video budget", sv: "Kostnadsspärr och budget per video" },
          ],
        },
        {
          label: { en: "Media", sv: "Media" },
          nodes: [
            { en: "FFmpeg render, captions, audio mix", sv: "FFmpeg-rendering, textning, ljudmix" },
            { en: "Quality checks and targeted repair", sv: "Kvalitetskontroll och riktad reparation" },
          ],
        },
        {
          label: { en: "Data and services", sv: "Data och tjänster" },
          nodes: [
            { en: "PostgreSQL (Prisma) and pg-boss queue", sv: "PostgreSQL (Prisma) och pg-boss-kö" },
            { en: "LLM, image, voice and video providers", sv: "Leverantörer för text, bild, röst och video" },
            { en: "Platform publishing APIs", sv: "Plattformarnas publicerings-API:er" },
          ],
        },
      ],
    },
    decisions: [
      {
        title: { en: "A queue in the database, not a separate broker", sv: "En kö i databasen, inte en separat mäklare" },
        body: {
          en: "pg-boss on PostgreSQL gives durable jobs, retries with backoff and cron scheduling without adding Redis. Each job advances one step and re-enqueues, so a restart never loses progress.",
          sv: "pg-boss på PostgreSQL ger hållbara jobb, omförsök med fördröjning och schemaläggning utan att lägga till Redis. Varje jobb tar ett steg och lägger sig i kön igen, så en omstart tappar aldrig något.",
        },
      },
      {
        title: { en: "Spending is opt-in and capped", sv: "Kostnader kräver aktivt val och har tak" },
        body: {
          en: "Real AI calls refuse to run unless paid generation is explicitly enabled, and a per-video budget refuses any call that would cross the cap before it is sent. The test setup forces the gate off and strips every real credential.",
          sv: "Riktiga AI-anrop vägrar köras om inte betald generering uttryckligen slagits på, och en budget per video stoppar varje anrop som skulle gå över taket innan det skickas. Testmiljön tvingar spärren att vara på och tar bort alla riktiga nycklar.",
        },
      },
      {
        title: { en: "Idempotency in the schema", sv: "Idempotens i databasschemat" },
        body: {
          en: "Unique constraints on series and slot, and on video and platform, make duplicate scheduling and double publishing impossible even when two processes race.",
          sv: "Unika villkor på serie och tidslucka, och på video och plattform, gör dubbel schemaläggning och dubbel publicering omöjlig även när två processer krockar.",
        },
      },
      {
        title: { en: "Check, then repair what failed", sv: "Kontrollera, och laga det som brast" },
        body: {
          en: "Quality checks fail by category and trigger targeted repairs, and the failure reasons are fed back into the next attempt instead of blindly regenerating.",
          sv: "Kvalitetskontrollen underkänner per kategori och startar riktade reparationer, och skälen skickas med i nästa försök i stället för att allt genereras om i blindo.",
        },
      },
    ],
    challenges: [
      {
        title: { en: "Scheduled uploads failing in production", sv: "Schemalagda uppladdningar som föll i drift" },
        body: {
          en: "Uploads began failing with authorisation errors because access tokens were never refreshed before use. I traced the root cause, made every publish attempt refresh the token first, added a regression test and ran exactly one recovery upload per channel.",
          sv: "Uppladdningar började falla på behörighetsfel eftersom åtkomsttoken aldrig förnyades före användning. Jag spårade grundorsaken, lät varje publiceringsförsök förnya token först, lade till ett regressionstest och körde exakt en återställningsuppladdning per kanal.",
        },
      },
      {
        title: { en: "Images with unreadable text", sv: "Bilder med oläslig text" },
        body: {
          en: "Generated images sometimes contained garbled lettering. A local OCR check with Tesseract now rejects images that contain readable text; titles are composed separately with FFmpeg on text-free art.",
          sv: "Genererade bilder innehöll ibland förvrängd text. En lokal OCR-kontroll med Tesseract underkänner nu bilder med läsbar text; titlar läggs i stället på med FFmpeg ovanpå bilder utan text.",
        },
      },
    ],
    quality: {
      testing: {
        en: "About 1,100 Vitest tests across more than a hundred test files, some running against a real database. The project’s own log records 1,122 of 1,123 passing on the latest branch, with the single failure documented as pre-existing. I have not re-run the suite for this portfolio.",
        sv: "Omkring 1 100 Vitest-tester i över hundra testfiler, vissa mot en riktig databas. Projektets egen logg redovisar 1 122 av 1 123 godkända på den senaste grenen, där det enda felet är dokumenterat sedan tidigare. Jag har inte kört om sviten för den här portfolion.",
      },
      deployment: {
        en: "Runs as two systemd services on a small private server, with PostgreSQL in a container and daily backups. The web interface is not public.",
        sv: "Körs som två systemd-tjänster på en liten privat server, med PostgreSQL i en container och daglig säkerhetskopiering. Webbgränssnittet är inte publikt.",
      },
      security: {
        en: "OAuth tokens are encrypted at rest, the operator signs in with a single account, and media is served only through authenticated routes.",
        sv: "OAuth-token lagras krypterade, operatören loggar in med ett enda konto och media visas bara via inloggade routes.",
      },
    },
    highlights: [
      { en: "1080×1920 H.264 render with Ken Burns motion and crossfades", sv: "Rendering i 1080×1920 H.264 med Ken Burns-rörelse och övertoningar" },
      { en: "Burned-in captions fitted to word timings from the voice track", sv: "Inbrända undertexter anpassade efter ordens tidpunkter i röstspåret" },
      { en: "Music ducked under the voice and loudness normalised in two passes to −14 LUFS", sv: "Musik som sänks under rösten och ljudnivå normaliserad i två pass till −14 LUFS" },
      { en: "Timezone- and daylight-saving-aware scheduling with automatic retry rounds", sv: "Schemaläggning som hanterar tidszoner och sommartid, med automatiska omförsök" },
      { en: "Email alerts when a slot can’t be filled or a publication is blocked", sv: "Mejlvarningar när en tidslucka inte kan fyllas eller en publicering blockeras" },
    ],
    contribution: {
      en: "Developed using an AI-assisted engineering workflow, with a focus on product requirements, system architecture, implementation, testing and iterative quality assurance. I defined the product and the safety rules, directed the implementation, reviewed and tested the changes, ran the production incident and operate the system.",
      sv: "Utvecklad med ett AI-assisterat arbetssätt, med fokus på krav, systemarkitektur, implementation, testning och löpande kvalitetssäkring. Jag definierade produkten och säkerhetsreglerna, styrde implementationen, granskade och testade ändringarna, hanterade incidenten i drift och driver systemet.",
    },
  },
  internal: [
    "Contribution wording is your proposed AI-assisted text — approve or edit.",
    "Channel names, handles, hosting provider and published video links are intentionally omitted.",
  ],
};
