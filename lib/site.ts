export const site = {
  name: "Rebin Youssef",
  title: "Rebin Youssef — Frontend / Fullstack Developer",
  shortTitle: "Rebin Youssef",
  description:
    "Frontend / fullstack developer building fast, accessible web apps with Next.js, React and TypeScript. Based in Sweden.",
  url: "https://rebinyoussef.com",
  ogImage: "/og.png",
  email: "rebinyoussef2@gmail.com",
  location: "Sweden",
  links: {
    github: "https://github.com/KesiiR",
    linkedin: "https://www.linkedin.com/in/rebin-youssef-6a11b0364/",
    email: "mailto:rebinyoussef2@gmail.com",
  },
  nav: [
    { href: "/", label: "Home" },
    { href: "/projects", label: "Projects" },
    { href: "/about", label: "About" },
    { href: "/experience", label: "Experience" },
    { href: "/contact", label: "Contact" },
  ],
} as const;

export type SiteConfig = typeof site;
