import type { L } from "@/lib/i18n";

/** Copy that only appears in the homepage flagship panels. */
export const panels = {
  practify: {
    facts: [
      {
        term: { en: "Problem", sv: "Problemet" },
        detail: {
          en: "Students, employers and coordinators had no shared place to run internships.",
          sv: "Studenter, arbetsgivare och utbildningsledare saknade en gemensam plats för LIA.",
        },
      },
      {
        term: { en: "What I built", sv: "Det jag byggde" },
        detail: {
          en: "Role-based apps, matching with explanations, application timelines and a digital logbook.",
          sv: "Rollbaserade vyer, matchning med förklaringar, tidslinjer för ansökningar och en digital loggbok.",
        },
      },
      {
        term: { en: "My role", sv: "Min roll" },
        detail: {
          en: "Everything: product, design, code, tests and deployment.",
          sv: "Allt: produkt, design, kod, tester och drift.",
        },
      },
    ],
    strip: { en: "Screens from the current version, with test data", sv: "Skärmar från nuvarande version, med testdata" },
  },
  routinekit: {
    worksTitle: { en: "What works today", sv: "Det här fungerar i dag" },
    works: [
      { en: "Visual daily schedule with picture support, in three display modes", sv: "Visuellt dagsschema med bildstöd, i tre visningslägen" },
      { en: "Routines one step at a time, one task per screen", sv: "Rutiner ett steg i taget, en uppgift per skärm" },
      { en: "A planning mode for caregivers, behind a PIN", sv: "Ett planeringsläge för stödpersoner, bakom en PIN-kod" },
      { en: "Everything stored on the device in an encrypted database; fully offline", sv: "Allt lagras i telefonen i en krypterad databas; helt offline" },
      { en: "Swedish and English, guided onboarding and ready-made templates", sv: "Svenska och engelska, guidad start och färdiga mallar" },
      { en: "Unit, component and end-to-end tests in CI", sv: "Enhets-, komponent- och end-to-end-tester i CI" },
    ] as L[],
    uiNote: {
      en: "Screens from the Android emulator with demo profiles. Some show the Swedish interface.",
      sv: "Skärmar från Android-emulatorn med demoprofiler. En del visar det engelska gränssnittet.",
    },
  },
  vowenora: {
    columns: [
      {
        title: { en: "Merged", sv: "Sammanslaget" },
        items: [{ en: "Foundation, accounts and authorisation", sv: "Grund, konton och behörighet" }],
      },
      {
        title: { en: "Built, not yet merged", sv: "Byggt, inte sammanslaget" },
        items: [
          { en: "Storefront and ten collections", sv: "Butik och tio kollektioner" },
          { en: "Website builder and publishing", sv: "Hemsidebyggare och publicering" },
          { en: "Design and QR studios", sv: "Design- och QR-studio" },
          { en: "Guest uploads and private album", sv: "Gästuppladdning och privat album" },
        ],
      },
      {
        title: { en: "Planned", sv: "Planerat" },
        items: [
          { en: "Payments and checkout", sv: "Betalning och kassa" },
          { en: "Production hosting", sv: "Produktionsdrift" },
        ],
      },
    ] as { title: L; items: L[] }[],
    tests: {
      en: "Unit, integration and browser tests with Vitest and Playwright.",
      sv: "Enhets-, integrations- och webbläsartester med Vitest och Playwright.",
    },
    collections: { en: "Ten wedding collections, rendered by the app", sv: "Tio bröllopskollektioner, renderade av appen" },
  },
};
