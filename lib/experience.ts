export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights?: string[];
  stack?: string[];
};

export const experience: Experience[] = [
  {
    company: "Independent",
    role: "Frontend / fullstack developer",
    period: "2025 — now",
    location: "Sweden",
    summary:
      "Building my own products end to end. Practify, an internship platform for Swedish vocational IT programs, is the largest ongoing project — designed, coded, and deployed solo, now live at practify.se.",
    highlights: [
      "Shipped Practify from idea to deployed product as a solo developer",
      "Owning the full stack — product decisions, design, code, and deployment",
      "Iterating on feedback from students, companies, and coordinators",
    ],
    stack: [
      "React",
      "TypeScript",
      "Node.js / Express",
      "MongoDB",
      "Tailwind",
      "Cloudflare Pages",
      "Render",
    ],
  },
  {
    company: "IDi Profiling",
    role: "Frontend developer (LIA / internship)",
    period: "Jan — Jun 2026",
    location: "Stockholm",
    summary:
      "Shipped real production code on a small team — diving into everything from React features to C#/.NET backend and PostgreSQL migrations from day one.",
    highlights: [
      "Contributing production code from day one on a small team",
      "Working across the stack — React frontend, C#/.NET backend, PostgreSQL",
      "Authored and ran database migrations against a live PostgreSQL setup",
    ],
    stack: [
      "React",
      "TypeScript",
      "C# / .NET",
      "Entity Framework",
      "PostgreSQL",
    ],
  },
];

export const earlierWork: Experience[] = [
  {
    company: "Eskilstuna kommun",
    role: "Youth recreation leader",
    period: "2022 — now",
    location: "Eskilstuna",
    summary:
      "Supporting youth aged 12 to 20 with guidance and meaningful free time. Working closely with social services, schools, and police on questions of safety and youth development.",
  },
  {
    company: "Ärsta & Klostergatan supported housing",
    role: "Support worker (substitute)",
    period: "2022",
    location: "Eskilstuna",
    summary:
      "Helped young adults aged 18–25 with daily structure, contact with authorities, and schooling. Significant individual responsibility and close dialogue with both residents and partner agencies.",
  },
  {
    company: "Stenhammarsskolan",
    role: "Student mentor",
    period: "2020 — 2021",
    location: "Flen",
    summary:
      "Mentor for students with special needs — including ADHD, autism, and dyslexia. Worked preventatively to increase attendance and create a safer school environment.",
  },
  {
    company: "Meby Behandlingshem (treatment center)",
    role: "Care assistant / Support worker",
    period: "2016 — 2020",
    location: "Flen",
    summary:
      "Four years supporting at-risk youth in finding a better path forward. This is where I developed my leadership, my ability to handle pressure, and an analytical eye for people and situations that I still rely on today.",
  },
];
