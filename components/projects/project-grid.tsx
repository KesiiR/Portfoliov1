import type { Locale } from "@/lib/i18n";
import { activeProjects } from "@/lib/content/projects";
import { ProjectCard } from "@/components/projects/project-card";

export function localeProjectsGrid(locale: Locale, id: string) {
  return (
    <div id={id} className="grid gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
      {activeProjects.map((p) => (
        <div key={p.slug} data-project={p.slug} data-categories={p.categories.join(" ")}>
          <ProjectCard project={p} locale={locale} />
        </div>
      ))}
    </div>
  );
}
