"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TechBadge } from "@/components/tech-badge";
import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

const statusLabel: Record<Project["status"], string> = {
  live: "Live",
  wip: "In progress",
  archived: "Archived",
};

const statusClass: Record<Project["status"], string> = {
  live: "bg-accent-soft text-primary",
  wip: "bg-accent-soft/50 text-primary",
  archived: "bg-muted text-muted-foreground",
};

export function ProjectCard({ project }: { project: Project }) {
  const ref = React.useRef<HTMLAnchorElement>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handleMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--spotlight-x", `${e.clientX - rect.left}px`);
      el.style.setProperty("--spotlight-y", `${e.clientY - rect.top}px`);
    };
    const handleLeave = () => {
      el.style.removeProperty("--spotlight-x");
      el.style.removeProperty("--spotlight-y");
    };
    el.addEventListener("pointermove", handleMove);
    el.addEventListener("pointerleave", handleLeave);
    return () => {
      el.removeEventListener("pointermove", handleMove);
      el.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  return (
    <Link
      ref={ref}
      href={`/projects/${project.slug}`}
      className="spotlight-card group relative flex h-full flex-col rounded-xl border border-border/60 bg-card/50 p-6 transition-all hover:-translate-y-0.5 hover:border-border hover:bg-card hover:shadow-lg"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>{project.year}</span>
            <span>·</span>
            <span
              className={cn(
                "rounded-sm px-1.5 py-0.5 font-mono text-[11px] uppercase tracking-wider",
                statusClass[project.status]
              )}
            >
              {statusLabel[project.status]}
            </span>
          </div>
          <h3 className="text-lg font-semibold tracking-tight text-foreground">
            {project.title}
          </h3>
        </div>
        <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-all group-hover:text-foreground group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </div>

      <p className="mt-3 text-sm text-muted-foreground text-pretty">
        {project.tagline}
      </p>

      <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
        {project.stack.slice(0, 5).map((tech) => (
          <TechBadge key={tech} tech={tech} />
        ))}
        {project.stack.length > 5 && (
          <span className="self-center text-[0.7rem] text-muted-foreground">
            +{project.stack.length - 5}
          </span>
        )}
      </div>
    </Link>
  );
}
