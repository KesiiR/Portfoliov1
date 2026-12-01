import { localeProjectsGrid } from "@/components/projects/project-grid";
import type { Locale } from "@/lib/i18n";
import type { Category } from "@/lib/content/types";
import { FilterControls } from "@/components/projects/filter-controls";
import { CardGlow } from "@/components/interactions";

/**
 * Server-rendered grid of every project, plus client filter controls that
 * hide/show cards by category. Without JavaScript all projects are visible.
 */
export function ProjectFilter({
  locale,
  categories,
  projects,
}: {
  locale: Locale;
  categories: Category[];
  projects: { slug: string; categories: Category[] }[];
}) {
  return (
    <div>
      <FilterControls locale={locale} categories={categories} projects={projects} gridId="all-projects" />
      {localeProjectsGrid(locale, "all-projects")}
      <CardGlow containerId="all-projects" />
    </div>
  );
}
