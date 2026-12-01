import type { Project } from "../types";

/**
 * Archived course projects. Their URLs already exist and stay live. Claims
 * that the code contradicts or that can't be verified have been removed.
 */
export const strajkBowling: Project = {
  slug: "strajk-bowling",
  title: "Strajk Bowling",
  tier: "archived",
  retired: true,
  order: 20,
  published: true,
  categories: ["full-stack"],
  statusKind: "archived",
  status: { en: "Archived course exam project, 2025", sv: "Arkiverat examensprojekt i en kurs, 2025" },
  card: {
    en: "A bowling lane booking app with strict validation, built against a provided API.",
    sv: "En app för att boka bowlingbanor med strikt validering, byggd mot ett givet API.",
  },
  lead: {
    en: "A React and TypeScript booking app built against an API provided by the course.",
    sv: "En bokningsapp i React och TypeScript byggd mot ett API som kursen tillhandahöll.",
  },
  year: "2025",
  timeline: { en: "2025", sv: "2025" },
  role: { en: "Solo course project", sv: "Soloprojekt i en kurs" },
  stack: ["React", "TypeScript", "React Router", "Vite"],
  tint: "--tint-archive",
  links: {},
  gallery: [],
  caseStudy: {
    problem: {
      en: "The brief: let a customer book lanes for a group, with the right number of shoes, and confirm the booking.",
      sv: "Uppdraget: låt en kund boka banor för ett sällskap, med rätt antal skor, och bekräfta bokningen.",
    },
    solution: {
      en: "A booking form and a confirmation view. The form is validated on submit: at most four players per lane and exactly one shoe size per player. The booking is sent to the course’s API Gateway endpoint, and the confirmation shows the booking reference the API returns.",
      sv: "Ett bokningsformulär och en bekräftelsevy. Formuläret valideras när det skickas: högst fyra spelare per bana och exakt en skostorlek per spelare. Bokningen skickas till kursens API Gateway-endpoint, och bekräftelsen visar bokningsnumret som API:t returnerar.",
    },
    contribution: { en: "Solo course project; the API was provided.", sv: "Soloprojekt i en kurs; API:t var givet." },
    highlights: [
      { en: "Typed validation of players, lanes and shoe sizes", sv: "Typad validering av spelare, banor och skostorlekar" },
      { en: "Two routes: booking and confirmation", sv: "Två routes: bokning och bekräftelse" },
    ],
  },
  internal: [
    "Removed: the 'select → confirm → receipt' multi-step flow (the app has two routes), 'generated booking number' (it reformats the API's id), server-side pricing and double validation (backend was not Rebin's code).",
  ],
};

export const bulletinBoard: Project = {
  slug: "bulletin-board",
  title: "Bulletin Board",
  tier: "archived",
  retired: true,
  order: 21,
  published: true,
  categories: ["full-stack"],
  statusKind: "archived",
  status: { en: "Archived course project, 2025", sv: "Arkiverat kursprojekt, 2025" },
  card: {
    en: "A serverless bulletin board on AWS Lambda and DynamoDB, with a React frontend.",
    sv: "En serverlös anslagstavla på AWS Lambda och DynamoDB, med en frontend i React.",
  },
  lead: {
    en: "An individual exam in an AWS course: post, edit and list messages on a fully serverless backend.",
    sv: "En individuell examination i en AWS-kurs: skriv, redigera och lista meddelanden på en helt serverlös backend.",
  },
  year: "2025",
  timeline: { en: "2025", sv: "2025" },
  role: { en: "Solo course project", sv: "Soloprojekt i en kurs" },
  stack: ["React", "Tailwind CSS", "AWS Lambda", "API Gateway", "DynamoDB", "Serverless Framework"],
  tint: "--tint-archive",
  links: {},
  gallery: [],
  caseStudy: {
    problem: {
      en: "The brief: a message board where users post, edit and read messages, without running a server.",
      sv: "Uppdraget: en anslagstavla där användare skriver, redigerar och läser meddelanden, utan att köra en egen server.",
    },
    solution: {
      en: "Lambda functions behind an HTTP API Gateway, deployed with the Serverless Framework, store messages in DynamoDB. A message is validated before every write, an edit first checks that the message exists, and a secondary index returns one user’s messages sorted by date.",
      sv: "Lambda-funktioner bakom en HTTP API Gateway, driftsatta med Serverless Framework, lagrar meddelanden i DynamoDB. Ett meddelande valideras före varje skrivning, en ändring kontrollerar först att meddelandet finns och ett sekundärt index ger en användares meddelanden sorterade efter datum.",
    },
    contribution: { en: "Solo course project.", sv: "Soloprojekt i en kurs." },
    highlights: [
      { en: "Per-user listing through a DynamoDB secondary index", sv: "Listning per användare via ett sekundärt index i DynamoDB" },
      { en: "Validation in the Lambda layer before any write", sv: "Validering i Lambda-lagret före varje skrivning" },
    ],
    learned: {
      en: "Listing every message uses a full table scan sorted in memory, and edits aren’t tied to the author. Both would change before real use.",
      sv: "Att lista alla meddelanden görs med en hel tabellskanning som sorteras i minnet, och ändringar är inte knutna till författaren. Båda skulle ändras innan riktig användning.",
    },
  },
  internal: [
    "Removed: 'React hosted on S3' (no bucket or deploy config found).",
    "The public repo anslagstavla-shui commits .serverless/serverless-state.json with what look like AWS account ids — recommend removing before linking it.",
  ],
};

export const airbeanChatbot: Project = {
  slug: "airbean-chatbot",
  title: "AirBean Coffee Chatbot",
  tier: "archived",
  retired: true,
  order: 22,
  published: true,
  categories: ["ai-automation"],
  statusKind: "archived",
  status: { en: "Archived course exercise, 2025", sv: "Arkiverad kursövning, 2025" },
  card: {
    en: "A small chatbot exercise from my 2025 AI course: a coffee assistant for a course app.",
    sv: "En liten chattbotövning från min AI-kurs 2025: en kaffeassistent till en kursapp.",
  },
  lead: {
    en: "An exercise from the AI course in which I later built the TechNova RAG Chatbot.",
    sv: "En övning från AI-kursen där jag senare byggde TechNova RAG Chatbot.",
  },
  year: "2025",
  timeline: { en: "2025", sv: "2025" },
  role: { en: "Solo course exercise", sv: "Kursövning" },
  stack: [],
  tint: "--tint-archive",
  links: {},
  gallery: [],
  caseStudy: {
    problem: {
      en: "A course exercise: a chatbot that recommends coffee from the course’s AirBean menu.",
      sv: "En kursövning: en chattbot som rekommenderar kaffe från kursens AirBean-meny.",
    },
    solution: {
      en: "The source for this exercise isn’t in my repositories any more, so this page no longer lists technical details. The TechNova RAG Chatbot from the same course shows the same techniques, with code.",
      sv: "Koden till den här övningen finns inte längre i mina kodförråd, så sidan listar inte längre tekniska detaljer. TechNova RAG Chatbot från samma kurs visar samma tekniker, med kod.",
    },
    contribution: { en: "Course exercise.", sv: "Kursövning." },
  },
  internal: [
    "Source code not found in any repository, organisation or local folder. All technical claims removed. Route kept; recommendation in the approval document.",
  ],
};

export const languageCoach: Project = {
  slug: "language-coach",
  title: "Language Coach",
  tier: "archived",
  retired: true,
  order: 23,
  published: true,
  categories: ["ai-automation"],
  statusKind: "archived",
  status: { en: "Archived course exercise, 2025", sv: "Arkiverad kursövning, 2025" },
  card: {
    en: "A small chatbot exercise from my 2025 AI course: translation and grammar help.",
    sv: "En liten chattbotövning från min AI-kurs 2025: översättning och grammatikhjälp.",
  },
  lead: {
    en: "An exercise from the AI course in which I later built the TechNova RAG Chatbot.",
    sv: "En övning från AI-kursen där jag senare byggde TechNova RAG Chatbot.",
  },
  year: "2025",
  timeline: { en: "2025", sv: "2025" },
  role: { en: "Solo course exercise", sv: "Kursövning" },
  stack: [],
  tint: "--tint-archive",
  links: {},
  gallery: [],
  caseStudy: {
    problem: {
      en: "A course exercise: a chatbot that translates sentences or corrects grammar.",
      sv: "En kursövning: en chattbot som översätter meningar eller rättar grammatik.",
    },
    solution: {
      en: "The source for this exercise isn’t in my repositories any more, so this page no longer lists technical details. The TechNova RAG Chatbot from the same course shows the same techniques, with code.",
      sv: "Koden till den här övningen finns inte längre i mina kodförråd, så sidan listar inte längre tekniska detaljer. TechNova RAG Chatbot från samma kurs visar samma tekniker, med kod.",
    },
    contribution: { en: "Course exercise.", sv: "Kursövning." },
  },
  internal: [
    "Source code not found. All technical claims removed. Route kept; recommendation in the approval document.",
  ],
};
