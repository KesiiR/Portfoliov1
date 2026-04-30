import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/brand-icons";
import { buttonVariants } from "@/components/ui/button";
import { ProjectCard } from "@/components/project-card";
import { TechBadge } from "@/components/tech-badge";
import {
  Marginalia,
  MonoMetaRule,
  PulseDot,
} from "@/components/signature";
import { BackgroundPaths } from "@/components/background-paths";
import { Typewriter } from "@/components/typewriter";
import { featuredProjects } from "@/lib/projects";
import { skills } from "@/lib/skills";
import { site } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-border">
        <BackgroundPaths />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-20 pb-20 sm:pt-28 sm:pb-32">
          <div className="max-w-160 space-y-8">
            <div className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-muted-foreground">
              <PulseDot />
              Available for work · {site.location}
            </div>

            <h1 className="relative text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.05] tracking-[-0.03em] font-medium text-balance animate-in fade-in slide-in-from-bottom-2 duration-500">
              <span aria-hidden className="invisible">
                Frontend / fullstack developer building accessible web apps.
              </span>
              <span className="absolute inset-0">
                Frontend / fullstack developer building{" "}
                <Typewriter
                  text={[
                    "real products.",
                    "fast UIs.",
                    "accessible web apps.",
                    "things that ship.",
                  ]}
                  speed={110}
                  initialDelay={400}
                  waitTime={3200}
                  deleteSpeed={60}
                  className="italic font-normal text-primary"
                  cursorChar=""
                  cursorClassName="ml-1 inline-block w-0.75 h-[0.95em] align-text-bottom bg-primary"
                />
              </span>
            </h1>

            <p className="max-w-130 text-lg leading-relaxed text-muted-foreground text-pretty">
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

            <dl className="grid grid-cols-2 gap-x-8 gap-y-4 border-t border-border pt-8 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Stack
                </dt>
                <dd className="mt-1 text-sm font-medium">
                  Next.js · React · TS
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Focus
                </dt>
                <dd className="mt-1 text-sm font-medium">
                  Web apps
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Based in
                </dt>
                <dd className="mt-1 text-sm font-medium">{site.location}</dd>
              </div>
            </dl>
          </div>

          <Marginalia
            rotate={-4}
            className="absolute right-4 top-32 lg:right-8 xl:right-16"
          >
            ↓ scroll for the
            <br />
            good stuff ✦
          </Marginalia>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
          <div className="mb-10 space-y-3">
            <MonoMetaRule label="01 — projects" note="three i'm proud of" />
            <div className="flex items-end justify-between gap-4">
              <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
                Selected projects
              </h2>
              <Link
                href="/projects"
                className="hidden text-sm font-medium text-muted-foreground transition-colors hover:text-foreground sm:inline-flex sm:items-center sm:gap-1"
              >
                All projects
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* STACK */}
      <section>
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20 sm:py-24">
          <div className="mb-10 space-y-3">
            <MonoMetaRule label="02 — stack" note="tools i reach for" />
            <h2 className="text-3xl font-medium tracking-tight sm:text-4xl">
              Stack
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((group) => (
              <div key={group.category} className="space-y-3">
                <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  <span className="size-1.5 rounded-full bg-primary" />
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
        </div>
      </section>
    </>
  );
}
