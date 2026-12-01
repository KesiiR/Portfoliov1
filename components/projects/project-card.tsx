import Image from "next/image";
import Link from "@/components/link";
import { localePath, type Locale } from "@/lib/i18n";
import type { Project } from "@/lib/content/types";
import { shot } from "@/lib/content/screenshots";
import { ContourField } from "@/components/decor/contour";
import { StackLine } from "@/components/common";
import { cn } from "@/lib/utils";

/**
 * Project card: tinted well with the cover bleeding off the bottom, a contour
 * corner, and the live site's cursor-following glow. The title link is
 * stretched over the card, so the whole card is one tab stop.
 */
export function ProjectCard({
  project,
  locale,
  headingLevel = "h3",
  priority = false,
  className,
  style,
}: {
  project: Project;
  locale: Locale;
  headingLevel?: "h2" | "h3";
  priority?: boolean;
  className?: string;
  style?: React.CSSProperties;
}) {
  const cover = shot(project.cover, locale);
  const Heading = headingLevel;
  const mobile = cover?.kind === "mobile";
  return (
    <article className={cn("project-card flex flex-col gap-3.5", className)} style={style}>
      <div
        className="card-well relative overflow-hidden rounded-xl px-[22px] pt-[22px] max-sm:px-[18px] max-sm:pt-[18px]"
        style={{ background: `var(${project.tint})` }}
      >
        <span className="card-spot" aria-hidden="true" />
        <div aria-hidden="true" className="absolute top-[-10px] right-[-20px] h-[120px] w-[200px]">
          <ContourField width={200} height={120} lines={9} seed={project.order} opacity={0.35} draw="static" />
        </div>
        {cover ? (
          mobile ? (
            <div className="relative z-[1] flex aspect-[16/10] justify-center overflow-hidden">
              <div
                className="w-[46%] overflow-hidden rounded-t-[22px] border-x-[5px] border-t-[5px]"
                style={{ boxShadow: "var(--card-shadow)", borderColor: "var(--phone-bezel)" }}
              >
                <Image
                  src={cover.src}
                  width={cover.width}
                  height={cover.height}
                  alt={cover.alt[locale]}
                  sizes="(min-width: 1024px) 180px, 45vw"
                  priority={priority}
                  className="block h-auto w-full"
                />
              </div>
            </div>
          ) : (
            <div className="relative z-[1] overflow-hidden rounded-t-lg" style={{ boxShadow: "var(--card-shadow)" }}>
              <Image
                src={cover.src}
                width={cover.width}
                height={cover.height}
                alt={cover.alt[locale]}
                sizes="(min-width: 1024px) 380px, (min-width: 640px) 45vw, 92vw"
                priority={priority}
                className="block aspect-[16/10] h-auto w-full object-cover object-top"
              />
            </div>
          )
        ) : (
          <div aria-hidden="true" className="relative z-[1] aspect-[16/10]" />
        )}
      </div>
      <Heading className="m-0 mt-1 text-h3">
        <Link href={localePath(locale, `/projects/${project.slug}`)} className="stretched-link text-ink no-underline hover:text-ink">
          {project.title}
        </Link>
      </Heading>
      <p className="m-0 text-base leading-[1.55]">{project.card[locale]}</p>
      <p className="m-0 text-sm leading-normal text-muted">{project.status[locale]}</p>
      <StackLine stack={project.stack.slice(0, 5)} />
    </article>
  );
}
