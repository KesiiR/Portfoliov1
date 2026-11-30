import { localePath, type Locale } from "@/lib/i18n";
import type { Project } from "@/lib/content/types";
import { absoluteUrl, site } from "@/lib/site";
import { hero, spokenLanguages } from "@/lib/content/profile";

function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function PersonJsonLd({ locale }: { locale: Locale }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Person",
        name: site.name,
        jobTitle: hero.role[locale],
        url: absoluteUrl(localePath(locale, "/")),
        email: `mailto:${site.email}`,
        address: { "@type": "PostalAddress", addressLocality: "Stockholm", addressCountry: "SE" },
        knowsLanguage: spokenLanguages.map((l) => l.name.en),
        alumniOf: { "@type": "EducationalOrganization", name: "Folkhögskolan Göteborg" },
        knowsAbout: [
          "Full-stack development",
          "Frontend development",
          "Backend development",
          "React",
          "TypeScript",
          ".NET",
          "Node.js",
          "Mobile app development",
          "SaaS",
          "AI integration",
          "Automation",
          "Software testing",
          "Accessibility",
        ],
        sameAs: [site.links.github, site.links.linkedin],
      }}
    />
  );
}

export function ProjectJsonLd({ project, locale }: { project: Project; locale: Locale }) {
  const url = absoluteUrl(localePath(locale, `/projects/${project.slug}`));
  return (
    <JsonLd
      data={[
        {
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          description: project.card[locale],
          url,
          inLanguage: locale,
          dateCreated: project.year,
          author: { "@type": "Person", name: site.name, url: site.url },
          keywords: project.stack.join(", "),
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: site.name, item: absoluteUrl(localePath(locale, "/")) },
            { "@type": "ListItem", position: 2, name: locale === "en" ? "Projects" : "Projekt", item: absoluteUrl(localePath(locale, "/projects")) },
            { "@type": "ListItem", position: 3, name: project.title, item: url },
          ],
        },
      ]}
    />
  );
}
