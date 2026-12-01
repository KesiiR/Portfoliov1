"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import type { Category } from "@/lib/content/types";
import { fill, ui } from "@/lib/content/ui";
import { cn } from "@/lib/utils";

type Filter = "all" | Category;

/** Text filter buttons with counts and a sliding underline (aria-pressed). */
export function FilterControls({
  locale,
  categories,
  projects,
  gridId,
}: {
  locale: Locale;
  categories: Category[];
  projects: { slug: string; categories: Category[] }[];
  gridId: string;
}) {
  const [active, setActive] = useState<Filter>("all");
  const count = (f: Filter) => (f === "all" ? projects.length : projects.filter((p) => p.categories.includes(f)).length);
  const filters: Filter[] = ["all", ...categories.filter((c) => count(c) > 0)];

  useEffect(() => {
    const grid = document.getElementById(gridId);
    if (!grid) return;
    let i = 0;
    grid.querySelectorAll<HTMLElement>("[data-project]").forEach((el) => {
      const show = active === "all" || (el.dataset.categories ?? "").split(" ").includes(active);
      el.hidden = !show;
      el.classList.remove("fade-item");
      if (show) {
        el.style.setProperty("--i", String(i++));
        void el.offsetWidth;
        el.classList.add("fade-item");
      }
    });
  }, [active, gridId]);

  const visible = count(active);
  return (
    <div className="mb-10 flex flex-col gap-3">
      <div role="group" aria-label={ui.filter.label[locale]} className="flex flex-wrap gap-x-6 gap-y-1">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={active === f}
            aria-controls={gridId}
            onClick={() => setActive(f)}
            className={cn(
              "group relative inline-flex min-h-11 cursor-pointer items-center gap-1.5 border-0 bg-transparent p-0 text-base font-medium",
              active === f ? "text-ink" : "text-muted hover:text-ink",
            )}
          >
            {f === "all" ? ui.filter.all[locale] : ui.categories[f][locale]}
            <span className="text-sm text-muted tabular-nums">{count(f)}</span>
            <span
              aria-hidden="true"
              className={cn(
                "absolute right-0 bottom-1.5 left-0 h-0.5 origin-left rounded-full bg-action transition-transform duration-[240ms] ease-[var(--ease-out)]",
                active === f ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50",
              )}
            />
          </button>
        ))}
      </div>
      <p role="status" className="m-0 text-sm text-muted">
        {visible === 1 ? ui.filter.showingOne[locale] : fill(ui.filter.showing[locale], { n: visible })}
      </p>
    </div>
  );
}
