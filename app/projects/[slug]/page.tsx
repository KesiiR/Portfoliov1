import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowLeft, ArrowUpRight, Globe } from "lucide-react";
import { GithubIcon } from "@/components/brand-icons";
import { buttonVariants } from "@/components/ui/button";
import { TechBadge } from "@/components/tech-badge";
import { Separator } from "@/components/ui/separator";
import { projects, getProjectBySlug } from "@/lib/projects";
import { getProjectMdx } from "@/lib/mdx";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: project.title,
    description: project.tagline,
    openGraph: {
      title: `${project.title} - ${site.shortTitle}`,
      description: project.tagline,
      type: "article",
    },
  };
}

const mdxComponents = {
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2
      className="mt-12 mb-4 text-2xl font-semibold tracking-tight text-foreground"
      {...props}
    />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3
      className="mt-8 mb-3 text-lg font-semibold tracking-tight text-foreground"
      {...props}
    />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className="my-4 leading-relaxed text-foreground/90 text-pretty" {...props} />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className="my-4 ml-6 list-disc space-y-2 text-foreground/90" {...props} />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className="my-4 ml-6 list-decimal space-y-2 text-foreground/90" {...props} />
  ),
  li: (props: React.HTMLAttributes<HTMLLIElement>) => (
    <li className="leading-relaxed" {...props} />
  ),
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a
      className="text-primary underline-offset-4 hover:underline"
      {...props}
    />
  ),
  strong: (props: React.HTMLAttributes<HTMLElement>) => (
    <strong className="font-semibold text-foreground" {...props} />
  ),
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      className="my-6 border-l-2 border-primary/60 bg-muted/40 px-4 py-3 italic text-foreground/80"
      {...props}
    />
  ),
  code: (props: React.HTMLAttributes<HTMLElement>) => (
    <code
      className="rounded-sm border border-border/60 bg-muted px-1.5 py-0.5 font-mono text-[0.85em]"
      {...props}
    />
  ),
};

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const source = await getProjectMdx(slug);

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <Link
        href="/projects"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" />
        All projects
      </Link>

      <header className="mt-8 space-y-5">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground">
          <span>{project.year}</span>
          <span>·</span>
          <span>{project.role}</span>
          {project.status === "archived" && (
            <>
              <span>·</span>
              <span>Archived</span>
            </>
          )}
        </div>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl text-balance">
          {project.title}
        </h1>
        <p className="text-xl text-muted-foreground text-pretty">
          {project.tagline}
        </p>

        <div className="flex flex-wrap gap-2 pt-2">
          {project.links.live && (
            <Link
              href={project.links.live}
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({ size: "sm" })}
            >
              <Globe className="size-3.5" />
              Live
              <ArrowUpRight className="size-3.5" />
            </Link>
          )}
          {project.links.repo && (
            <Link
              href={project.links.repo}
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({ size: "sm", variant: "outline" })}
            >
              <GithubIcon className="size-3.5" />
              Repo
            </Link>
          )}
        </div>
      </header>

      <Separator className="my-10" />

      <section className="space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Summary
        </p>
        <p className="text-lg text-foreground/90 text-pretty">{project.summary}</p>
      </section>

      <section className="mt-10 grid gap-8 sm:grid-cols-2">
        <div className="space-y-3">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Stack
          </p>
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <TechBadge key={tech} tech={tech} />
            ))}
          </div>
        </div>
        <div className="space-y-3">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Highlights
          </p>
          <ul className="space-y-2 text-sm text-foreground/90">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-2">
                <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {source && (
        <>
          <Separator className="my-12" />
          <div className="text-base">
            <MDXRemote source={source} components={mdxComponents} />
          </div>
        </>
      )}

      <Separator className="my-12" />

      <div className="flex items-center justify-between text-sm">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          All projects
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
        >
          Get in touch
          <ArrowUpRight className="size-3.5" />
        </Link>
      </div>
    </article>
  );
}
