import { getRoutableProject, routableSlugs } from "@/lib/content/projects";
import { ogImage, ogSize } from "@/lib/og";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Fallstudie · Rebin Youssef";

export function generateStaticParams() {
  return routableSlugs("sv").map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getRoutableProject(slug, "sv");
  return ogImage({
    kicker: "Fallstudie · Rebin Youssef",
    title: project?.title ?? "Rebin Youssef",
    footer: project ? project.status.sv : "www.rebinyoussef.se",
  });
}
