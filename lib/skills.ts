export type SkillGroup = {
  category: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    category: "Frontend",
    items: [
      "React",
      "TypeScript",
      "JavaScript",
      "HTML5 & CSS3",
      "Tailwind CSS",
      "Bootstrap",
      "Redux Toolkit",
      "Zustand",
      "React Router",
    ],
  },
  {
    category: "Backend",
    items: [
      "Node.js",
      "Express",
      "C# / .NET",
      "Entity Framework",
      "REST APIs",
      "JWT auth (httpOnly cookies)",
    ],
  },
  {
    category: "Databases",
    items: ["MongoDB", "PostgreSQL", "Supabase"],
  },
  {
    category: "AI / ML",
    items: [
      "LangChain.js",
      "Ollama",
      "RAG (Retrieval-Augmented Generation)",
      "Vector databases (Supabase vector)",
    ],
  },
  {
    category: "Cloud & DevOps",
    items: ["AWS (S3, serverless / Lambda)", "Vercel", "Render", "Git / GitHub"],
  },
  {
    category: "Tools & methods",
    items: [
      "Agile / Scrum",
      "Code reviews",
      "Database migrations",
      "Responsive / mobile-first design",
    ],
  },
];
