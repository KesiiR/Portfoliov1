import Link from "@/components/link";
import { localePath, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/content/ui";
import { activeProjects, categoriesInUse, flagships, showcase } from "@/lib/content/projects";
import { shot } from "@/lib/content/screenshots";
import { site } from "@/lib/site";
import { btnPrimary, btnSecondary, textLink } from "@/lib/styles";
import { Hero } from "@/components/home/hero";
import { PractifyPanel, RoutineKitPanel, VowenoraPanel } from "@/components/home/flagships";
import { AboutBlock, ContactBand, Evidence, HowIBuild, MoreProjects, Skills, Timeline } from "@/components/home/sections";
import { ContourField } from "@/components/decor/contour";
import { Glow, HandNote, NoteArrow } from "@/components/decor/ornaments";
import { BrowserFrame } from "@/components/frames";
import { StackLine, StatusLine } from "@/components/common";
import { ProjectFilter } from "@/components/projects/project-filter";
import { PersonJsonLd } from "@/components/json-ld";

export function HomeView({ locale }: { locale: Locale }) {
  return (
    <>
      <PersonJsonLd locale={locale} />
      <Hero locale={locale} />
      <section id="work" aria-labelledby="sel">
        <div className="container-page pt-14 pb-10">
          <div className="grid-12 items-end gap-y-3">
            <h2 id="sel" className="col-span-12 m-0 text-h2 lg:col-span-5">
              {ui.sections.selectedWork[locale]}
            </h2>
            <p className="col-span-12 m-0 font-serif text-[21px] leading-[1.45] lg:col-span-6 lg:col-start-7">
              {ui.sections.selectedWorkLead[locale]}
            </p>
          </div>
        </div>
        <PractifyPanel locale={locale} />
        <RoutineKitPanel locale={locale} />
        <VowenoraPanel locale={locale} />
      </section>
      <MoreProjects locale={locale} />
      <Evidence locale={locale} />
      <HowIBuild locale={locale} />
      <AboutBlock locale={locale} />
      <Timeline locale={locale} />
      <ContactBand locale={locale} />
    </>
  );
}

function PageIntro({ title, lead, note }: { title: string; lead: string; note?: string }) {
  return (
    <header className="relative overflow-hidden pt-14 pb-16 md:pt-20 md:pb-20" style={{ background: "linear-gradient(180deg, var(--bg-hero), var(--bg))" }}>
      <Glow className="top-[-200px] right-[2%] max-md:hidden" size={620} />
      <div aria-hidden="true" className="absolute top-0 right-0 h-full w-full md:w-[58%]">
        <ContourField width={840} height={420} lines={16} seed={1.7} draw="load" opacity={0.28} />
      </div>
      <div className="container-page relative flex max-w-[1320px] flex-col gap-5">
        <h1 className="rise m-0 text-display">{title}</h1>
        <p className="rise m-0 max-w-[52ch] text-lead" style={{ ["--rise-delay" as string]: "60ms" } as React.CSSProperties}>
          {lead}
        </p>
        {note ? (
          <div className="flex items-end gap-1 pt-2" aria-hidden="true">
            <HandNote as="span" rotate={-4}>
              {note}
            </HandNote>
            <NoteArrow className="rotate-[-60deg]" />
          </div>
        ) : null}
      </div>
    </header>
  );
}

export function ProjectsView({ locale }: { locale: Locale }) {
  const show = showcase[0];
  const showShot = show ? shot(show.cover, locale) : undefined;
  return (
    <>
      <PageIntro
        title={ui.projectsPage.title[locale]}
        lead={ui.projectsPage.lead[locale]}
        note={ui.projectsPage.note[locale]}
      />

      <section aria-labelledby="featured" className="container-page pt-4">
        <h2 id="featured" className="m-0 mb-8 text-[clamp(1.625rem,1.4rem+0.8vw,2.125rem)] font-semibold tracking-[-0.015em]">
          {ui.projectsPage.featured[locale]}
        </h2>
        {/*
          Shared rows: each card spans four rows of the list grid (visual, title,
          description, status) through subgrid, so cards in the same grid row
          align row by row whatever their text length. Every visual uses the same
          16:11 well; browser frames bleed off its bottom edge, the phone is
          height-driven and centred.
        */}
        <ol className="m-0 grid list-none gap-x-6 gap-y-12 p-0 md:grid-cols-3">
          {flagships.map((p, index) => {
            const s = shot(p.cover, locale);
            return (
              <li key={p.slug} className="project-card relative row-span-4 grid grid-rows-subgrid gap-y-3">
                <div className="card-well relative aspect-[16/11] overflow-hidden rounded-xl px-5 pt-5" style={{ background: `var(${p.tint})` }}>
                  <span className="card-spot" aria-hidden="true" />
                  {s ? (
                    s.kind === "mobile" ? (
                      <div
                        className="relative z-[1] mx-auto aspect-[9/13] h-full overflow-hidden rounded-t-[22px] border-x-[5px] border-t-[5px]"
                        style={{ borderColor: "var(--phone-bezel)" }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={s.src} alt={s.alt[locale]} width={s.width} height={s.height} loading="lazy" className="block h-full w-full object-cover object-top" />
                      </div>
                    ) : (
                      <div className="relative z-[1]">
                        <BrowserFrame shot={s} locale={locale} sizes="(min-width: 768px) 30vw, 92vw" shadow={false} className="rounded-b-none" priority={index === 0} />
                      </div>
                    )
                  ) : null}
                </div>
                <h3 className="m-0 mt-1 text-h3">
                  <Link href={localePath(locale, `/projects/${p.slug}`)} className="stretched-link text-ink no-underline">
                    {p.title}
                  </Link>
                </h3>
                <p className="m-0 self-start text-base">{p.card[locale]}</p>
                <StatusLine project={p} locale={locale} className="self-start text-sm text-muted" />
              </li>
            );
          })}
        </ol>
      </section>

      {show ? (
        <section aria-labelledby="showcase" className="relative mt-20 overflow-hidden py-16 md:py-24" style={{ background: "var(--showcase-bg)" }}>
          <ContourField width={1440} height={720} lines={20} seed={3.3} opacity={0.26} />
          <div className="container-page relative grid-12 items-center gap-y-10">
            <div className="col-span-12 flex flex-col gap-5 lg:col-span-5">
              <p className="m-0 text-sm font-semibold text-link">{ui.projectsPage.showcaseKicker[locale]}</p>
              <h2 id="showcase" className="m-0 text-flagship">
                {show.title}
              </h2>
              <StatusLine project={show} locale={locale} />
              <p className="m-0 text-lead">{show.lead[locale]}</p>
              <ul className="m-0 flex list-none flex-col gap-2 p-0 text-base">
                {(show.caseStudy.decisions ?? []).map((d) => (
                  <li key={d.title.en} className="flex items-baseline gap-3">
                    <span aria-hidden="true" className="size-2 shrink-0 translate-y-[-2px] rounded-[2px] bg-action" />
                    {d.title[locale]}
                  </li>
                ))}
              </ul>
              <StackLine stack={show.stack} />
              <p className="m-0">
                <Link href={localePath(locale, `/projects/${show.slug}`)} className={textLink}>
                  {ui.actions.readCase[locale]}
                  <span className="sr-only">: {show.title}</span>
                </Link>
              </p>
            </div>
            <div className="col-span-12 lg:col-span-7">
              {showShot ? (
                <div className="reveal lift rounded-[10px]" data-reveal>
                  <BrowserFrame shot={showShot} locale={locale} sizes="(min-width: 1024px) 56vw, 92vw" />
                </div>
              ) : null}
            </div>
          </div>
        </section>
      ) : null}

      <section aria-labelledby="all" className="container-page pt-20 md:pt-28">
        <h2 id="all" className="m-0 mb-8 text-h2">
          {ui.projectsPage.all[locale]}
        </h2>
        <ProjectFilter
          locale={locale}
          categories={categoriesInUse()}
          projects={activeProjects.map((p) => ({ slug: p.slug, categories: p.categories }))}
        />
      </section>
    </>
  );
}

export function AboutView({ locale }: { locale: Locale }) {
  return (
    <>
      <PersonJsonLd locale={locale} />
      <div className="relative overflow-hidden pb-4" style={{ background: "linear-gradient(180deg, var(--bg-hero), var(--bg) 70%)" }}>
        <Glow className="top-[-160px] right-[6%] max-md:hidden" size={600} />
        <div aria-hidden="true" className="absolute top-0 right-0 h-[520px] w-full md:w-[55%]">
          <ContourField width={800} height={520} lines={16} seed={2.6} draw="load" opacity={0.28} />
        </div>
        <div className="relative pt-2 md:pt-4">
          <AboutBlock locale={locale} headingLevel="h1" />
        </div>
      </div>
      <HowIBuild locale={locale} />
      <Timeline locale={locale} />
      <ContactBand locale={locale} />
    </>
  );
}

export function ExperienceView({ locale }: { locale: Locale }) {
  return (
    <>
      <div className="relative overflow-hidden pb-6" style={{ background: "linear-gradient(180deg, var(--bg-hero), var(--bg) 70%)" }}>
        <div aria-hidden="true" className="absolute top-0 right-0 h-[420px] w-full md:w-[50%]">
          <ContourField width={720} height={420} lines={14} seed={0.6} draw="load" opacity={0.26} />
        </div>
        <div className="relative">
          <Timeline locale={locale} headingLevel="h1" showCv />
        </div>
      </div>
      <Skills locale={locale} />
      <ContactBand locale={locale} />
    </>
  );
}

export function ContactView({ locale }: { locale: Locale }) {
  return (
    <div className="-mt-[72px] md:-mt-[136px]">
      <ContactBand locale={locale} headingLevel="h1" />
    </div>
  );
}

export function NotFoundView({ locale }: { locale: Locale }) {
  return (
    <section className="relative overflow-hidden" style={{ background: "linear-gradient(180deg, var(--bg-hero), var(--bg))" }}>
      <div aria-hidden="true" className="absolute inset-0">
        <ContourField width={1200} height={600} lines={16} seed={4.2} draw="load" opacity={0.26} />
      </div>
      <div className="container-page relative flex min-h-[60vh] flex-col items-start justify-center gap-5 py-24">
        <p className="m-0 font-hand text-2xl text-link">404</p>
        <h1 className="m-0 text-display">{ui.notFound.title[locale]}</h1>
        <p className="m-0 max-w-[44ch] text-lead">{ui.notFound.body[locale]}</p>
        <div className="flex flex-wrap gap-3">
          <Link href={localePath(locale, "/")} className={btnPrimary}>
            {ui.notFound.home[locale]}
          </Link>
          <Link href={localePath(locale, "/projects")} className={btnSecondary}>
            {ui.notFound.projects[locale]}
          </Link>
        </div>
        <p className="m-0 text-sm text-muted">{site.email}</p>
      </div>
    </section>
  );
}
