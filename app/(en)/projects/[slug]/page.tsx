import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/projects/case-study";
import { ProjectJsonLd } from "@/components/json-ld";
import { getRoutableProject, routableSlugs } from "@/lib/content/projects";
import { projectMetadata } from "@/lib/content/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return routableSlugs("en").map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return projectMetadata("en", slug);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getRoutableProject(slug, "en");
  if (!project) notFound();
  return (
    <>
      {project.retired ? null : <ProjectJsonLd project={project} locale="en" />}
      <CaseStudy project={project} locale="en" />
    </>
  );
}
