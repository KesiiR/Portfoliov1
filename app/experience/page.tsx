import type { Metadata } from "next";
import { TechBadge } from "@/components/tech-badge";
import { earlierWork, experience, type Experience } from "@/lib/experience";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Experience",
  description: `Roles and engagements — what ${site.name} has worked on.`,
};

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <header className="mb-12 space-y-4">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Experience
        </p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Roles and engagements
        </h1>
      </header>

      <ol className="relative space-y-12">
        {experience.map((item, idx) => (
          <ExperienceItem key={`${item.company}-${idx}`} item={item} />
        ))}
      </ol>

      <section className="mt-24 space-y-8">
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Background
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-foreground/90 text-pretty">
            Before I chose to focus on development I spent eight years
            working with people — mostly youth in vulnerable situations.
            It&apos;s a background I bring with me into tech: patience, the
            ability to read a room, and being able to communicate clearly
            even when things are complicated.
          </p>
        </div>

        <ol className="relative space-y-12">
          {earlierWork.map((item, idx) => (
            <ExperienceItem key={`${item.company}-${idx}`} item={item} />
          ))}
        </ol>
      </section>
    </div>
  );
}

function ExperienceItem({ item }: { item: Experience }) {
  return (
    <li className="relative pl-6 before:absolute before:left-0 before:top-2 before:h-2 before:w-2 before:rounded-full before:bg-primary after:absolute after:left-[3px] after:top-5 after:h-[calc(100%-1rem)] after:w-px after:bg-border last:after:hidden">
      <div className="space-y-3">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          {item.period} · {item.location}
        </p>
        <div>
          <h3 className="text-xl font-semibold tracking-tight">
            {item.role}
          </h3>
          <p className="text-sm text-muted-foreground">{item.company}</p>
        </div>
        <p className="text-foreground/90 text-pretty">{item.summary}</p>
        {item.highlights && item.highlights.length > 0 && (
          <ul className="space-y-2">
            {item.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-sm text-foreground/80">
                <span className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground/60" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        )}
        {item.stack && item.stack.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {item.stack.map((s) => (
              <TechBadge key={s} tech={s} />
            ))}
          </div>
        )}
      </div>
    </li>
  );
}
