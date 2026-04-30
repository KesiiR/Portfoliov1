import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/brand-icons";
import { buttonVariants } from "@/components/ui/button";
import { ProjectCard } from "@/components/project-card";
import { TechBadge } from "@/components/tech-badge";
import { featuredProjects } from "@/lib/projects";
import { skills } from "@/lib/skills";
import { site } from "@/lib/site";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <section className="pt-20 pb-16 sm:pt-28 sm:pb-24">
        <div className="max-w-3xl space-y-6">
          <p className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-muted/40 px-3 py-1 text-xs font-medium text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary animate-pulse" />
            Available for work
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Frontend / fullstack developer building{" "}
            <span className="text-primary">fast</span>, accessible web apps.
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground text-pretty">
            I&apos;m {site.name.split(" ")[0]} — a developer based in{" "}
            {site.location}. I design and build products from idea to
            production, with a focus on performance, design quality, and
            readable code.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link href="/projects" className={buttonVariants({ size: "lg" })}>
              View projects
              <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/contact"
              className={buttonVariants({ variant: "outline", size: "lg" })}
            >
              Get in touch
            </Link>
            <Link
              href={site.links.github}
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({ variant: "ghost", size: "lg" })}
            >
              <GithubIcon className="size-4" />
              GitHub
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-border/50 py-16">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Selected projects
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Three things I&apos;m proud of right now.
            </p>
          </div>
          <Link
            href="/projects"
            className="hidden text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:inline-flex sm:items-center sm:gap-1"
          >
            All projects
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section className="border-t border-border/50 py-16">
        <div className="mb-10">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Stack
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            The tools I reach for first.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => (
            <div key={group.category} className="space-y-3">
              <h3 className="text-sm font-medium text-muted-foreground">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <TechBadge key={item} tech={item} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
