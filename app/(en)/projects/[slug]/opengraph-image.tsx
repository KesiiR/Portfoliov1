import { getRoutableProject, routableSlugs } from "@/lib/content/projects";
import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Case study · Rebin Youssef";

export function generateStaticParams() {
  return routableSlugs("en").map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getRoutableProject(slug, "en");
  return ogImage({
    kicker: "Case study · Rebin Youssef",
    title: project?.title ?? "Rebin Youssef",
    footer: project ? project.status.en : "www.rebinyoussef.se",
  });
}
