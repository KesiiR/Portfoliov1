import type { MetadataRoute } from "next";
import { projects } from "@/lib/content/projects";
import { localePath } from "@/lib/i18n";
import { absoluteUrl } from "@/lib/site";

const BUILD_DATE = new Date();

/** Every page in both languages, with hreflang alternates, on the www host. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/projects", "/about", "/experience", "/contact", ...projects.map((p) => `/projects/${p.slug}`)];
  return paths.flatMap((path) => {
    const languages = { en: absoluteUrl(localePath("en", path)), sv: absoluteUrl(localePath("sv", path)) };
    const priority = path === "/" ? 1 : path.startsWith("/projects/") ? 0.7 : 0.8;
    return (["en", "sv"] as const).map((locale) => ({
      url: languages[locale],
      lastModified: BUILD_DATE,
      changeFrequency: "monthly" as const,
      priority,
      alternates: { languages: { ...languages, "x-default": languages.en } },
    }));
  });
}
