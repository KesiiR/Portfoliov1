import type { Metadata } from "next";
import { ProjectCard } from "@/components/project-card";
import { ItalicAccent, MonoMetaRule } from "@/components/signature";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description: `Projects and case studies - what ${site.name} has built.`,
};

export default function ProjectsPage() {
  const live = projects.filter((p) => p.status === "live");
  const archived = projects.filter((p) => p.status === "archived");

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <header className="mb-12 space-y-4 sm:mb-16">
        <MonoMetaRule label="00 - projects" />
        <h1 className="text-4xl font-medium tracking-tight sm:text-5xl text-balance">
          Things I&apos;ve <ItalicAccent>built</ItalicAccent>.
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground text-pretty">
          Click any project for a case study where I walk through the
          problem, technical choices, and what I learned.
        </p>
      </header>

      {live.length > 0 && (
        <section className="space-y-6">
          <MonoMetaRule label="01 - active" note="live in production" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {live.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
      )}

      {archived.length > 0 && (
        <section className="mt-16 space-y-6">
          <MonoMetaRule label="02 - archived" note="course & solo work" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {archived.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
