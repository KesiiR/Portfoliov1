import Link from "@/components/link";
import { localePath, type L, type Locale } from "@/lib/i18n";
import type { Lane, Project } from "@/lib/content/types";
import { nextProject } from "@/lib/content/projects";
import { shot, shots, type Screenshot } from "@/lib/content/screenshots";
import { ui, fill } from "@/lib/content/ui";
import { textLink } from "@/lib/styles";
import { ContourField } from "@/components/decor/contour";
import { DoubleRule, Glow, PictureCards, dotGridStyle } from "@/components/decor/ornaments";
import { AutoFrame, BrowserFrame, PhoneFrame } from "@/components/frames";
import { Gallery } from "@/components/gallery";
import { StackLine, StatusLine } from "@/components/common";
import { cn } from "@/lib/utils";

type Props = { project: Project; locale: Locale };

const t = <T,>(v: L<T>, l: Locale) => v[l];

/** Atmosphere per project for the case-study hero band. */
function heroBand(project: Project): { style: React.CSSProperties; dark: boolean; decor: React.ReactNode } {
  switch (project.slug) {
    case "practify":
      return { style: dotGridStyle, dark: true, decor: <ContourField width={1440} height={700} lines={18} seed={2.1} opacity={0.16} draw="load" /> };
    case "routinekit":
      return { style: { background: "var(--routinekit-bg)" }, dark: false, decor: <PictureCards /> };
    case "vowenora":
      return { style: { background: "var(--vowenora-bg)" }, dark: false, decor: <DoubleRule /> };
    case "autopilot-reels":
      return {
        style: { background: "var(--showcase-bg)" },
        dark: false,
        decor: <ContourField width={1440} height={700} lines={20} seed={3.3} opacity={0.3} draw="load" />,
      };
    default:
      return {
        style: { background: `linear-gradient(180deg, var(${project.tint}) 0%, var(${project.tint}) 70%, var(--bg) 100%)` },
        dark: false,
        decor: (
          <div aria-hidden="true" className="absolute top-0 right-0 h-full w-full md:w-[60%]">
            <ContourField width={900} height={560} lines={16} seed={project.order * 0.7} opacity={0.28} draw="load" />
          </div>
        ),
      };
  }
}

function Breadcrumb({ project, locale, dark }: Props & { dark: boolean }) {
  return (
    <nav aria-label={ui.nav.breadcrumb[locale]} className="text-sm">
      <ol className="m-0 flex list-none flex-wrap gap-2 p-0" style={{ color: dark ? "var(--practify-text-2)" : "var(--text-muted)" }}>
        <li>
          <Link href={localePath(locale, "/projects")} className="inline-flex min-h-8 items-center" style={{ color: "inherit" }}>
            {ui.nav.projects[locale]}
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page" className="inline-flex min-h-8 items-center">
          {project.title}
        </li>
      </ol>
    </nav>
  );
}

function Facts({ project, locale, dark }: Props & { dark: boolean }) {
  const rows: [L, string][] = [
    [ui.caseStudy.facts.status, project.status[locale]],
    [ui.caseStudy.facts.role, project.role[locale]],
    [ui.caseStudy.facts.timeline, project.timeline[locale]],
  ];
  if (project.stack.length) rows.push([ui.caseStudy.facts.stack, project.stack.join(", ")]);
  return (
    <dl className="m-0 grid gap-x-8 gap-y-4 sm:grid-cols-2">
      {rows.map(([term, detail]) => (
        <div key={term.en} className="border-t pt-3" style={{ borderColor: dark ? "var(--panel-rule)" : "var(--border)" }}>
          <dt className="text-[13px] font-semibold" style={{ color: dark ? "var(--practify-text-2)" : "var(--text-muted)" }}>
            {term[locale]}
          </dt>
          <dd className="m-0 mt-1 text-[15px] leading-normal">{detail}</dd>
        </div>
      ))}
    </dl>
  );
}

function HeroComposition({ project, locale }: Props) {
  const desktop = shot(project.hero?.desktop ?? project.cover, locale);
  const mobile = shot(project.hero?.mobile, locale);
  const phones = shots(project.hero?.phones, locale);
  if (phones.length) {
    return (
      <div className="phone-fan flex items-start justify-center gap-3 sm:gap-5">
        {phones.map((s, i) => (
          <div key={s.id} style={{ marginTop: i === 1 ? 0 : 48 }}>
            <PhoneFrame shot={s} locale={locale} sizes="(min-width: 1024px) 200px, 28vw" width="clamp(96px, 26vw, 200px)" priority={i === 1} />
          </div>
        ))}
      </div>
    );
  }
  if (!desktop) return null;
  if (desktop.kind === "mobile") {
    return (
      <div className="flex justify-center">
        <PhoneFrame shot={desktop} locale={locale} sizes="260px" width={260} priority />
      </div>
    );
  }
  return (
    <div className={cn("relative", mobile ? "pb-12 sm:pl-16" : undefined)}>
      <BrowserFrame shot={desktop} locale={locale} sizes="(min-width: 1024px) 58vw, 92vw" priority />
      {mobile ? (
        <div className="absolute bottom-0 left-0 max-sm:hidden">
          <PhoneFrame shot={mobile} locale={locale} sizes="160px" width={160} />
        </div>
      ) : null}
    </div>
  );
}

function CaseHero({ project, locale }: Props) {
  const band = heroBand(project);
  const color = band.dark ? "var(--on-panel)" : undefined;
  return (
    <header className="relative overflow-hidden pt-10 pb-14 md:pt-14 md:pb-20" style={{ ...band.style, color }}>
      {band.decor}
      {project.tier === "project" ? <Glow className="top-[-120px] right-[8%] max-md:hidden" size={560} /> : null}
      <div className="container-page relative grid-12 items-center gap-y-10">
        <div className="col-span-12 flex flex-col gap-5 lg:col-span-5">
          <Breadcrumb project={project} locale={locale} dark={band.dark} />
          <h1
            className={cn(
              "rise m-0",
              project.serifTitle ? "font-serif text-[clamp(3.25rem,2.6rem+2vw,5.25rem)] leading-[0.95] font-normal italic" : "text-flagship",
            )}
          >
            {project.title}
          </h1>
          <p
            className="rise m-0 text-lead"
            style={{ ["--rise-delay" as string]: "60ms", color: band.dark ? "var(--practify-text-2)" : undefined } as React.CSSProperties}
          >
            {project.lead[locale]}
          </p>
          <Facts project={project} locale={locale} dark={band.dark} />
          {project.links.live ? (
            <p className="m-0 [&_a]:decoration-[var(--brand)]">
              <a href={project.links.live.href} className={textLink} style={{ color: "inherit" }}>
                {fill(ui.actions.visitSite[locale], { site: project.links.live.label })}
              </a>
            </p>
          ) : null}
        </div>
        <div className="col-span-12 lg:col-span-7">
          <HeroComposition project={project} locale={locale} />
        </div>
      </div>
    </header>
  );
}

function Block({ title, children, id, className }: { title: string; children: React.ReactNode; id: string; className?: string }) {
  return (
    <section aria-labelledby={id} className={cn("grid-12 gap-y-4 border-t pt-10 md:pt-12", className)} style={{ borderColor: "var(--border)" }}>
      <h2 id={id} className="col-span-12 m-0 text-[clamp(1.625rem,1.4rem+0.8vw,2.125rem)] leading-[1.1] font-semibold tracking-[-0.015em] lg:col-span-4">
        {title}
      </h2>
      <div className="col-span-12 lg:col-span-8">{children}</div>
    </section>
  );
}

function Prose({ text }: { text: string }) {
  return <p className="m-0 max-w-[64ch] text-prose">{text}</p>;
}

function Bullets({ items, locale }: { items: L[]; locale: Locale }) {
  return (
    <ul className="m-0 flex max-w-[64ch] list-none flex-col gap-2.5 p-0 text-[17px] leading-[1.5]">
      {items.map((it) => (
        <li key={it.en} className="flex items-baseline gap-3">
          <span aria-hidden="true" className="size-2 shrink-0 translate-y-[-2px] rounded-[2px] bg-action" />
          {it[locale]}
        </li>
      ))}
    </ul>
  );
}

function Sections({ items, locale }: { items: { title: L; body: L }[]; locale: Locale }) {
  return (
    <div className="grid gap-x-8 gap-y-6 md:grid-cols-2">
      {items.map((s) => (
        <div key={s.title.en} className="flex flex-col gap-1.5">
          <h3 className="m-0 text-lg font-semibold">{s.title[locale]}</h3>
          <p className="m-0 text-base leading-[1.6] text-muted">{s.body[locale]}</p>
        </div>
      ))}
    </div>
  );
}

/** Architecture drawn from the code, as lanes. Real text, so it reads as a list too. */
function Architecture({ lanes, caption, locale }: { lanes: Lane[]; caption?: L; locale: Locale }) {
  return (
    <figure className="m-0">
      <ol className="m-0 grid list-none gap-3 p-0 md:grid-cols-2 xl:grid-cols-4">
        {lanes.map((lane, i) => (
          <li key={lane.label.en} className="relative flex flex-col gap-2 rounded-xl border bg-surface p-4" style={{ borderColor: "var(--border)" }}>
            <span className="text-[13px] font-semibold text-link">
              {i + 1}. {lane.label[locale]}
            </span>
            <ul className="m-0 flex list-none flex-col gap-1.5 p-0 text-[15px] leading-snug">
              {lane.nodes.map((n) => (
                <li key={n.en} className="rounded-md px-2.5 py-1.5" style={{ background: "var(--bg-hero)" }}>
                  {n[locale]}
                </li>
              ))}
            </ul>
            {i < lanes.length - 1 ? (
              <span aria-hidden="true" className="absolute top-1/2 right-[-14px] z-[1] hidden -translate-y-1/2 text-lg text-link xl:block">
                →
              </span>
            ) : null}
          </li>
        ))}
      </ol>
      <figcaption className="mt-3 text-sm text-muted">
        {caption ? caption[locale] : null} {ui.caseStudy.architectureNote[locale]}
      </figcaption>
    </figure>
  );
}

function Journeys({ project, locale }: Props) {
  const items = project.caseStudy.journeys ?? [];
  return (
    <div className="grid gap-8 md:grid-cols-3">
      {items.map((j) => {
        const s = shot(j.shot, locale);
        return (
          <div key={j.title.en} className="flex flex-col gap-3">
            {s ? (
              <div className="reveal" data-reveal>
                <AutoFrame shot={s} locale={locale} sizes="(min-width: 768px) 30vw, 92vw" phoneWidth="min(220px, 70%)" shadow={false} className={s.kind === "mobile" ? "mx-auto" : undefined} />
              </div>
            ) : null}
            <h3 className="m-0 text-lg font-semibold">{j.title[locale]}</h3>
            <p className="m-0 text-base leading-[1.6] text-muted">{j.body[locale]}</p>
          </div>
        );
      })}
    </div>
  );
}

function Links({ project, locale }: Props) {
  const { live, repo } = project.links;
  return (
    <div className="flex flex-col gap-2 text-base">
      {live ? (
        <a href={live.href} className={textLink}>
          {fill(ui.actions.visitSite[locale], { site: live.label })}
        </a>
      ) : null}
      {repo ? (
        <a href={repo.href} className={textLink}>
          {repo.label}: {repo.href.replace("https://github.com/", "")}
        </a>
      ) : null}
      {!repo ? <p className="m-0 text-muted">{ui.caseStudy.noPublicLinks[locale]}</p> : null}
    </div>
  );
}

function NextProjectBand({ project, locale }: Props) {
  const next = nextProject(project.slug);
  const cover = shot(next.cover, locale);
  return (
    <section aria-labelledby="next" className="relative mt-20 overflow-hidden py-16" style={{ background: "var(--bg-hero)" }}>
      <ContourField width={1440} height={400} lines={14} seed={1.1} opacity={0.22} mirror />
      <div className="container-page relative flex flex-wrap items-center justify-between gap-8">
        <div className="flex flex-col gap-2">
          <p id="next" className="m-0 text-sm text-muted">
            {ui.actions.nextProject[locale]}
          </p>
          <Link href={localePath(locale, `/projects/${next.slug}`)} className="text-h2 text-ink no-underline hover:underline">
            {next.title}
          </Link>
          <p className="m-0 max-w-[48ch] text-base text-muted">{next.card[locale]}</p>
        </div>
        {cover && cover.kind === "desktop" ? (
          <div className="w-full max-w-[420px]">
            <BrowserFrame shot={cover} locale={locale} sizes="420px" />
          </div>
        ) : null}
        <p className="m-0 w-full text-base">
          <Link href={localePath(locale, "/projects")} className={textLink}>
            ← {ui.actions.backToProjects[locale]}
          </Link>
        </p>
      </div>
    </section>
  );
}

/** Flagship and showcase template. */
export function CaseStudyLong({ project, locale }: Props) {
  const cs = project.caseStudy;
  const gallery = shots(project.gallery, locale);
  let n = 0;
  const id = () => `s${++n}`;
  return (
    <article>
      <CaseHero project={project} locale={locale} />
      <div className="container-page flex flex-col gap-14 pt-14 md:gap-16 md:pt-20">
        {cs.overview ? (
          <Block id={id()} title={t(ui.caseStudy.overview, locale)}>
            <Prose text={cs.overview[locale]} />
          </Block>
        ) : null}
        <Block id={id()} title={t(ui.caseStudy.problem, locale)}>
          <Prose text={cs.problem[locale]} />
        </Block>
        {cs.goals?.length ? (
          <Block id={id()} title={t(ui.caseStudy.goals, locale)}>
            <Bullets items={cs.goals} locale={locale} />
          </Block>
        ) : null}
        <Block id={id()} title={t(ui.caseStudy.solution, locale)}>
          <Prose text={cs.solution[locale]} />
        </Block>
        {cs.whatExists ? (
          <Block id={id()} title={t(ui.caseStudy.whatExists, locale)}>
            <div className="grid gap-6 border-y py-6 sm:grid-cols-3" style={{ borderColor: "var(--vowenora-rule)" }}>
              {(
                [
                  [ui.caseStudy.working, cs.whatExists.working],
                  [ui.caseStudy.inDevelopment, cs.whatExists.development],
                  [ui.caseStudy.planned, cs.whatExists.planned],
                ] as [L, L[]][]
              ).map(([title, items]) => (
                <div key={title.en} className="flex flex-col gap-2">
                  <h3 className="m-0 text-[15px] font-semibold">{title[locale]}</h3>
                  {items.map((it) => (
                    <p key={it.en} className="m-0 text-[15px] leading-[1.45]">
                      {it[locale]}
                    </p>
                  ))}
                </div>
              ))}
            </div>
            {cs.whatExists.note ? <p className="m-0 mt-3 text-sm text-muted">{cs.whatExists.note[locale]}</p> : null}
          </Block>
        ) : null}
        {cs.journeys?.length ? (
          <section aria-labelledby="journeys" className="flex flex-col gap-8 border-t pt-10 md:pt-12" style={{ borderColor: "var(--border)" }}>
            <h2 id="journeys" className="m-0 text-[clamp(1.625rem,1.4rem+0.8vw,2.125rem)] leading-[1.1] font-semibold tracking-[-0.015em]">
              {ui.caseStudy.journeys[locale]}
            </h2>
            <Journeys project={project} locale={locale} />
          </section>
        ) : null}
        {gallery.length ? (
          <section aria-labelledby="screens" className="flex flex-col gap-8 border-t pt-10 md:pt-12" style={{ borderColor: "var(--border)" }}>
            <h2 id="screens" className="m-0 text-[clamp(1.625rem,1.4rem+0.8vw,2.125rem)] leading-[1.1] font-semibold tracking-[-0.015em]">
              {ui.caseStudy.screens[locale]}
            </h2>
            <Gallery shots={gallery} locale={locale} title={project.title} />
          </section>
        ) : null}
        <Block id={id()} title={t(ui.caseStudy.technology, locale)}>
          <StackLine stack={project.stack} className="text-[17px] text-ink" />
        </Block>
        {cs.architecture ? (
          <section aria-labelledby="architecture" className="flex flex-col gap-6 border-t pt-10 md:pt-12" style={{ borderColor: "var(--border)" }}>
            <h2 id="architecture" className="m-0 text-[clamp(1.625rem,1.4rem+0.8vw,2.125rem)] leading-[1.1] font-semibold tracking-[-0.015em]">
              {ui.caseStudy.architecture[locale]}
            </h2>
            <Architecture lanes={cs.architecture.lanes} caption={cs.architecture.caption} locale={locale} />
          </section>
        ) : null}
        {cs.decisions?.length ? (
          <Block id={id()} title={t(ui.caseStudy.decisions, locale)}>
            <Sections items={cs.decisions} locale={locale} />
          </Block>
        ) : null}
        {cs.challenges?.length ? (
          <Block id={id()} title={t(ui.caseStudy.challenges, locale)}>
            <Sections items={cs.challenges} locale={locale} />
          </Block>
        ) : null}
        {cs.highlights?.length ? (
          <Block id={id()} title={t(ui.caseStudy.highlights, locale)}>
            <Bullets items={cs.highlights} locale={locale} />
          </Block>
        ) : null}
        {cs.quality ? (
          <Block id={id()} title={t(ui.caseStudy.quality, locale)}>
            <div className="grid gap-x-8 gap-y-6 md:grid-cols-2">
              {(["security", "accessibility", "testing", "deployment"] as const)
                .filter((k) => cs.quality?.[k])
                .map((k) => (
                  <div key={k} className="flex flex-col gap-1.5">
                    <h3 className="m-0 text-lg font-semibold">{ui.caseStudy[k][locale]}</h3>
                    <p className="m-0 text-base leading-[1.6] text-muted">{cs.quality?.[k]?.[locale]}</p>
                  </div>
                ))}
            </div>
          </Block>
        ) : null}
        <Block id={id()} title={t(ui.caseStudy.contribution, locale)}>
          <Prose text={cs.contribution[locale]} />
        </Block>
        {cs.learned ? (
          <Block id={id()} title={t(ui.caseStudy.learned, locale)}>
            <Prose text={cs.learned[locale]} />
          </Block>
        ) : null}
        <Block id={id()} title={t(ui.caseStudy.links, locale)}>
          <Links project={project} locale={locale} />
        </Block>
      </div>
      <NextProjectBand project={project} locale={locale} />
    </article>
  );
}

/** Compact template, and the minimal page for retired (unlisted) projects. */
export function CaseStudyCompact({ project, locale }: Props) {
  const cs = project.caseStudy;
  const retired = Boolean(project.retired);
  // Retired pages carry no screenshots: their assets are no longer published.
  const gallery: Screenshot[] = retired ? [] : shots(project.gallery, locale);
  let n = 0;
  const id = () => `c${++n}`;
  return (
    <article>
      {retired ? (
        <header className="relative overflow-hidden pt-10 pb-12" style={{ background: "var(--tint-archive)" }}>
          <div className="container-page relative flex flex-col gap-5 [&>*]:max-w-[860px]">
            <Breadcrumb project={project} locale={locale} dark={false} />
            <h1 className="m-0 text-flagship">{project.title}</h1>
            <p className="m-0 text-lead">{project.lead[locale]}</p>
            <StatusLine project={project} locale={locale} />
            <p className="m-0 text-sm text-muted">{ui.projectsPage.retiredNote[locale]}</p>
          </div>
        </header>
      ) : (
        <CaseHero project={project} locale={locale} />
      )}
      <div className="container-page flex flex-col gap-14 pt-14 md:pt-16">
        <Block id={id()} title={t(ui.caseStudy.problemSolution, locale)}>
          <div className="flex flex-col gap-5">
            <Prose text={cs.problem[locale]} />
            <Prose text={cs.solution[locale]} />
          </div>
        </Block>
        {cs.architecture ? (
          <section aria-labelledby="architecture" className="flex flex-col gap-6 border-t pt-10 md:pt-12" style={{ borderColor: "var(--border)" }}>
            <h2 id="architecture" className="m-0 text-[clamp(1.625rem,1.4rem+0.8vw,2.125rem)] leading-[1.1] font-semibold tracking-[-0.015em]">
              {ui.caseStudy.architecture[locale]}
            </h2>
            <Architecture lanes={cs.architecture.lanes} caption={cs.architecture.caption} locale={locale} />
          </section>
        ) : null}
        <Block id={id()} title={t(ui.caseStudy.contribution, locale)}>
          <Prose text={cs.contribution[locale]} />
        </Block>
        {project.stack.length ? (
          <Block id={id()} title={t(ui.caseStudy.technology, locale)}>
            <StackLine stack={project.stack} className="text-[17px] text-ink" />
          </Block>
        ) : null}
        {cs.highlights?.length ? (
          <Block id={id()} title={t(ui.caseStudy.highlights, locale)}>
            <Bullets items={cs.highlights} locale={locale} />
          </Block>
        ) : null}
        {gallery.length > 1 ? (
          <section aria-labelledby="screens" className="flex flex-col gap-8 border-t pt-10 md:pt-12" style={{ borderColor: "var(--border)" }}>
            <h2 id="screens" className="m-0 text-[clamp(1.625rem,1.4rem+0.8vw,2.125rem)] leading-[1.1] font-semibold tracking-[-0.015em]">
              {ui.caseStudy.moreScreens[locale]}
            </h2>
            <Gallery shots={gallery} locale={locale} title={project.title} />
          </section>
        ) : null}
        {cs.learned ? (
          <Block id={id()} title={t(ui.caseStudy.learned, locale)}>
            <Prose text={cs.learned[locale]} />
          </Block>
        ) : null}
        {!retired ? (
          <Block id={id()} title={t(ui.caseStudy.links, locale)}>
            <Links project={project} locale={locale} />
          </Block>
        ) : null}
      </div>
      {!retired ? <NextProjectBand project={project} locale={locale} /> : (
        <div className="container-page pt-16">
          <Link href={localePath(locale, "/projects")} className={textLink}>
            {ui.caseStudy.seeCurrent[locale]} →
          </Link>
        </div>
      )}
    </article>
  );
}

export function CaseStudy({ project, locale }: Props) {
  return project.tier === "flagship" || project.tier === "showcase" ? (
    <CaseStudyLong project={project} locale={locale} />
  ) : (
    <CaseStudyCompact project={project} locale={locale} />
  );
}
