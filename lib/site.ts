/**
 * Site-wide configuration. The canonical production host is www — the apex
 * domain redirects to it — so every absolute URL (canonical, og:url, sitemap,
 * robots) must use this value.
 */
export const site = {
  name: "Rebin Youssef",
  url: "https://www.rebinyoussef.se",
  email: "rebinyoussef2@gmail.com",
  links: {
    github: "https://github.com/KesiiR",
    linkedin: "https://www.linkedin.com/in/rebin-youssef-6a11b0364/",
    email: "mailto:rebinyoussef2@gmail.com",
  },
} as const;

export type SiteConfig = typeof site;

export function absoluteUrl(path: string): string {
  if (path === "/" || path === "") return `${site.url}/`;
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
