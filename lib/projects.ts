export type ProjectStatus = "live" | "wip" | "archived";

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  year: number;
  status: ProjectStatus;
  role: string;
  stack: string[];
  highlights: string[];
  links: {
    live?: string;
    repo?: string;
    case?: string;
  };
  cover?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "practify",
    title: "Practify",
    tagline:
      "The full internship workflow for Swedish vocational IT programs in one place.",
    summary:
      "A platform that brings the entire LIA (work-integrated learning) workflow for Swedish vocational higher-education IT programs into one app. Three roles: students build profiles and apply to placements with a digital logbook, companies post listings and propose interview times, coordinators manage classes and follow student progress with comments. Built around a problem I lived through myself during my own internship.",
    year: 2026,
    status: "live",
    role: "Solo developer",
    stack: [
      "React",
      "TypeScript",
      "Node.js / Express",
      "MongoDB",
      "Tailwind",
      "Cloudflare Pages",
      "Render",
    ],
    highlights: [
      "Three roles (student / company / coordinator) with separate views and permissions",
      "Digital logbook that replaces manual paper-based handling",
      "Live at www.practify.se",
    ],
    links: {
      live: "https://www.practify.se",
    },
    featured: true,
  },
  {
    slug: "technova-rag",
    title: "TechNova RAG Chatbot",
    tagline: "AI customer support that actually cites its sources.",
    summary:
      "An AI-powered customer support assistant for a fictional tech company. Uses RAG to retrieve information from FAQ and policy documents stored in a vector database, shows source references in its replies, and politely declines questions outside its domain. Session memory of up to 10 messages. AI course project at top grade.",
    year: 2025,
    status: "archived",
    role: "Solo (AI course, top grade)",
    stack: [
      "Node.js / Express",
      "LangChain.js",
      "Ollama",
      "Supabase (pgvector)",
      "React",
      "Vite",
    ],
    highlights: [
      "Modular architecture (chains / prompts / retrievers / memory / utils)",
      "Smart self-adjusting retriever (top-grade extra)",
      "Shows source references in answers — no black box",
    ],
    links: {},
    featured: true,
  },
  {
    slug: "zenbu",
    title: "Zenbu",
    tagline: "Build Your Own Bowl — asian fusion takeaway.",
    summary:
      "An asian fusion takeaway app inspired by Wok to Walk. The hallmark feature is ”Build Your Own Bowl” where the customer picks base, protein, vegetables, and sauce. Two views: a customer flow with order tracking and a staff view to handle incoming orders. The name Zenbu (全部) means ”everything” in Japanese.",
    year: 2025,
    status: "live",
    role: "Team of 4",
    stack: [
      "React",
      "TypeScript",
      "Node.js / Express",
      "MongoDB",
      "JWT (httpOnly cookies)",
      "Zustand",
      "AWS S3",
      "Render",
    ],
    highlights: [
      "Customizable bowl builder with live price updates",
      "JWT auth via httpOnly cookies instead of localStorage",
      "Two separate flows — customer and staff — in the same app",
    ],
    links: {},
    featured: true,
  },
  {
    slug: "strajk-bowling",
    title: "Strajk Bowling",
    tagline: "Bowling lane booking app with real validation.",
    summary:
      "A web-based booking app for bowling lanes with strict validation (max 4 players per lane, exactly the right number of shoes per player), a confirmation page with a booking number, and pricing (120 SEK/person + 100 SEK/lane). Integrates with an AWS API Gateway backend. Final exam project.",
    year: 2025,
    status: "archived",
    role: "Solo (final exam project)",
    stack: ["React", "TypeScript", "React Router", "Vite"],
    highlights: [
      "Strict validation — players, shoes, and lanes always match",
      "Confirmation page with generated booking number",
      "Integrates with an AWS API Gateway backend",
    ],
    links: {},
  },
  {
    slug: "airbean-chatbot",
    title: "AirBean Coffee Chatbot",
    tagline: "Local LLM recommending coffee from live menu data.",
    summary:
      "A frontend-only chatbot for a coffee app. Fetches live menu data from AirBean's API and uses it as context in the prompt to a local LLM. Custom prompt template with few-shot prompting and recommendation logic based on customer preferences.",
    year: 2025,
    status: "archived",
    role: "Solo (AI course)",
    stack: ["React", "LangChain.js", "Ollama (local LLM)"],
    highlights: [
      "Live menu data injected into the prompt context",
      "Few-shot prompting for consistent recommendations",
      "Fully local — no calls to external LLM providers",
    ],
    links: {},
  },
  {
    slug: "language-coach",
    title: "Language Coach",
    tagline: "Minimal language coach with conversation memory.",
    summary:
      "A minimal language-coach chatbot where the user picks between translating sentences or having grammar corrected via a dropdown. The bot remembers conversation history through BufferMemory.",
    year: 2025,
    status: "archived",
    role: "Solo (AI course)",
    stack: ["React", "LangChain.js", "Ollama"],
    highlights: [
      "Two modes — translation and grammar correction",
      "BufferMemory for conversational context",
      "Local LLM via Ollama",
    ],
    links: {},
  },
  {
    slug: "bulletin-board",
    title: "Bulletin Board",
    tagline: "Serverless bulletin board on AWS.",
    summary:
      "A serverless bulletin board where users can post, edit, and view messages. Backend validation that messages exist before edits, sorting by date, and per-user filtering (filtering happens in the backend, not the frontend). AWS course project.",
    year: 2025,
    status: "archived",
    role: "Solo (AWS course)",
    stack: [
      "React",
      "AWS S3",
      "API Gateway",
      "Lambda",
      "DynamoDB",
      "Serverless Framework",
    ],
    highlights: [
      "Fully serverless — no servers to maintain",
      "Filtering and sorting in the backend, not the frontend",
      "Validation at the Lambda layer before any database write",
    ],
    links: {},
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
