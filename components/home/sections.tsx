import Link from "@/components/link";
import { localePath, type Locale } from "@/lib/i18n";
import { evidence } from "@/lib/content/evidence";
import { about, aiWorkflow, cvFiles, howIBuild, timeline } from "@/lib/content/profile";
import { getProject, homepageProjects } from "@/lib/content/projects";
import { ui } from "@/lib/content/ui";
import { site } from "@/lib/site";
import { btnPrimary, btnSecondary, textLink } from "@/lib/styles";
import { ContourField } from "@/components/decor/contour";
import { FadeRule, Glow, HandNote } from "@/components/decor/ornaments";
import { ProjectCard } from "@/components/projects/project-card";
import { SectionHead } from "@/components/common";
import { CardGlow } from "@/components/interactions";
import { CopyEmail } from "@/components/copy-email";

export function MoreProjects({ locale }: { locale: Locale }) {
  return (
    <section aria-labelledby="more" className="container-page pt-[72px] md:pt-32">
      <SectionHead id="more" title={ui.sections.moreProjects[locale]} lead={ui.sections.moreProjectsLead[locale]} className="pb-10" />
      <div id="home-cards" className="grid gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {homepageProjects.map((p) => (
          <ProjectCard key={p.slug} project={p} locale={locale} />
        ))}
      </div>
      <CardGlow containerId="home-cards" />
      <p className="m-0 mt-12 text-base">
        <Link href={localePath(locale, "/projects")} className={textLink}>
          {ui.actions.seeAll[locale]}
        </Link>
      </p>
    </section>
  );
}

export function Evidence({ locale }: { locale: Locale }) {
  return (
    <section aria-labelledby="ev" className="relative mt-[72px] overflow-hidden py-[72px] md:mt-32 md:py-[120px]" style={{ background: "var(--panel)" }}>
      <div aria-hidden="true" className="absolute top-[-20%] right-[-10%] h-[70%] w-[70%]">
        <ContourField width={900} height={500} lines={16} seed={0.4} opacity={0.2} />
      </div>
      <div
        aria-hidden="true"
        className="absolute top-0 left-[10%] h-80 w-[520px] max-w-full"
        style={{ background: "radial-gradient(ellipse at top, rgb(254 110 104 / 0.2), transparent 70%)" }}
      />
      <div className="container-page relative flex flex-col gap-10">
        <div className="flex max-w-[640px] flex-col gap-3">
          <h2 id="ev" className="m-0 text-[clamp(2.25rem,1.6rem+2vw,3.75rem)] leading-none font-semibold tracking-[-0.025em]" style={{ color: "var(--on-panel)" }}>
            {ui.sections.evidence[locale]}
          </h2>
          <p className="m-0 font-serif text-[21px] leading-[1.45]" style={{ color: "var(--on-panel-2)" }}>
            {ui.sections.evidenceLead[locale]}
          </p>
        </div>
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {evidence.map((group) => (
            <div key={group.title.en}>
              <h3 className="m-0 mb-1 text-[15px] font-semibold" style={{ color: "var(--brand)" }}>
                {group.title[locale]}
              </h3>
              {group.items.map((item) => (
                <div key={item.title.en} className="flex flex-col gap-1.5 border-t py-4" style={{ borderColor: "var(--panel-rule)" }}>
                  <h4 className="m-0 text-[17px] font-semibold" style={{ color: "var(--on-panel)" }}>
                    {item.title[locale]}
                  </h4>
                  <p className="m-0 text-[15px] leading-normal" style={{ color: "var(--on-panel-2)" }}>
                    {item.body[locale]}
                  </p>
                  <p className="m-0 text-sm" style={{ color: "var(--on-panel-2)" }}>
                    {item.projects.map((slug, i) => {
                      const p = getProject(slug);
                      if (!p) return null;
                      return (
                        <span key={slug}>
                          {i > 0 ? ", " : null}
                          <Link
                            href={localePath(locale, `/projects/${slug}`)}
                            className="inline-flex min-h-8 items-center decoration-[var(--brand)] hover:text-[var(--on-panel)]"
                            style={{ color: "var(--on-panel)" }}
                          >
                            {p.title}
                          </Link>
                        </span>
                      );
                    })}
                  </p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HowIBuild({ locale }: { locale: Locale }) {
  return (
    <section aria-labelledby="how" className="container-page pt-[72px] md:pt-32">
      <h2 id="how" className="m-0 mb-9 text-h2">
        {ui.sections.howIBuild[locale]}
      </h2>
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute top-[15px] right-0 left-[15px] h-[1.5px] max-lg:hidden"
          style={{ background: "linear-gradient(90deg, var(--action), transparent)" }}
        />
        <ol className="m-0 grid list-none gap-8 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {howIBuild.map((step, i) => (
            <li key={step.title.en} className="relative flex flex-col gap-2.5 pt-9">
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 flex size-[30px] items-center justify-center rounded-full border-[1.5px] bg-bg text-sm font-semibold text-link"
                style={{ borderColor: "var(--action)" }}
              >
                {i + 1}
              </span>
              <h3 className="m-0 mt-3 text-xl font-semibold">{step.title[locale]}</h3>
              <p className="m-0 text-base leading-[1.55]">{step.body[locale]}</p>
            </li>
          ))}
        </ol>
        <p className="m-0 mt-10 max-w-[70ch] border-t pt-6 font-serif text-[19px] leading-[1.5] text-muted" style={{ borderColor: "var(--border)" }}>
          {aiWorkflow.text[locale]}
        </p>
      </div>
    </section>
  );
}

export function AboutBlock({ locale, headingLevel = "h2" }: { locale: Locale; headingLevel?: "h1" | "h2" }) {
  const Heading = headingLevel;
  return (
    <section id="about" aria-labelledby="ab" className="container-page pt-[72px] md:pt-[136px]">
      <div className="grid-12 items-start gap-y-10">
        <div className="col-span-12 flex flex-col gap-6 lg:sticky lg:top-[104px] lg:col-span-5">
          <Heading id="ab" className="m-0 text-h2">
            {ui.sections.about[locale]}
          </Heading>
          <p className="m-0 font-serif text-[clamp(1.75rem,1.4rem+1vw,2.25rem)] leading-[1.2] tracking-[-0.005em]">{about.lead.text[locale]}</p>
          <FadeRule />
        </div>
        <div className="col-span-12 flex flex-col gap-6 lg:col-span-6 lg:col-start-7">
          <div className="flex max-w-[60ch] flex-col gap-5 text-prose">
            {about.paragraphs.map((p) => (
              <p key={p.en} className="m-0">
                {p[locale]}
              </p>
            ))}
          </div>
          <div className="pt-3">
            <h3 className="m-0 mb-1.5 text-[15px] font-semibold text-link">{ui.sections.taught[locale]}</h3>
            {about.taught.items.map((item) => (
              <div key={item.title.en} className="flex flex-col gap-1 border-t py-3.5" style={{ borderColor: "var(--border)" }}>
                <h4 className="m-0 text-base font-semibold">{item.title[locale]}</h4>
                <p className="m-0 text-[15px] leading-normal text-muted">
                  {item.body[locale]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Timeline({ locale, headingLevel = "h2" }: { locale: Locale; headingLevel?: "h1" | "h2" }) {
  const Heading = headingLevel;
  return (
    <section id="experience" aria-labelledby="ex" className="container-page pt-[72px] md:pt-32">
      <div className="grid-12 gap-y-8">
        <div className="col-span-12 flex flex-col gap-4 lg:col-span-4">
          <Heading id="ex" className="m-0 text-h2">
            {ui.sections.experience[locale]}
          </Heading>
          <p className="m-0 flex gap-5 text-sm text-muted">
            <span className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="size-2.5 rounded-full bg-action" />
              {ui.sections.legendSoftware[locale]}
            </span>
            <span className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="size-2.5 rounded-full border-[1.5px]" style={{ borderColor: "var(--action)" }} />
              {ui.sections.legendBefore[locale]}
            </span>
          </p>
        </div>
        <div className="relative col-span-12 lg:col-span-8 lg:col-start-5">
          <div aria-hidden="true" className="absolute top-2 bottom-8 left-[5px] w-[1.5px]" style={{ background: "var(--border)" }} />
          <ol className="m-0 list-none p-0">
            {timeline.map((entry) => (
              <li
                key={entry.title.en + entry.period.en}
                className="relative grid gap-x-6 gap-y-1 pb-7 pl-8 md:grid-cols-[150px_minmax(0,1fr)_minmax(0,1.2fr)]"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-[5px] left-0 size-3 rounded-full border-[1.5px]"
                  style={{
                    borderColor: "var(--action)",
                    background: entry.kind === "software" ? "var(--action)" : "var(--bg)",
                  }}
                />
                <span className="text-sm text-muted tabular-nums">{entry.period[locale]}</span>
                <span className="flex flex-col gap-0.5">
                  <span className="text-[17px] font-semibold">{entry.title[locale]}</span>
                  <span className="text-[15px] text-muted">{entry.org[locale]}</span>
                </span>
                <span className="text-[15px] leading-normal">{entry.body[locale]}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function ContactBand({ locale, headingLevel = "h2" }: { locale: Locale; headingLevel?: "h1" | "h2" }) {
  const Heading = headingLevel;
  return (
    <section
      id="contact"
      aria-labelledby="ct"
      className="relative mt-[72px] overflow-hidden py-[72px] md:mt-[136px] md:pt-32 md:pb-[136px]"
      style={{ background: "linear-gradient(180deg, var(--bg) 0%, var(--bg-hero) 22%, var(--bg-hero) 100%)" }}
    >
      <Glow className="bottom-[-30%] left-[-10%] max-md:size-[420px]!" size={780} />
      <div aria-hidden="true" className="absolute bottom-0 left-0 h-full w-full md:w-[60%]">
        <ContourField width={900} height={560} lines={18} seed={0.9} mirror opacity={0.28} fade="right" />
      </div>
      <div className="container-page relative grid-12">
        <div className="col-span-12 flex flex-col gap-6 lg:col-span-8 lg:col-start-5">
          <Heading id="ct" className="m-0 text-flagship">
            {ui.sections.contact[locale]}
          </Heading>
          <p className="m-0 font-serif text-[clamp(1.375rem,1.2rem+0.6vw,1.75rem)] leading-[1.3]">{ui.sections.contactLead[locale]}</p>
          <div className="flex flex-col items-start gap-2">
            <a
              href={site.links.email}
              className="font-sans text-[clamp(1.375rem,0.6rem+3.4vw,3rem)] font-medium tracking-[-0.02em] break-all [text-decoration-thickness:2px] [text-underline-offset:8px] sm:break-normal"
            >
              {site.email}
            </a>
            <HandNote rotate={-3} className="ml-2">
              {ui.sections.contactNote[locale]}
            </HandNote>
          </div>
          <div className="flex flex-wrap gap-3 max-sm:[&>*]:w-full">
            <CopyEmail locale={locale} />
            {cvFiles.en ? (
              <a href={cvFiles.en} className={btnPrimary} lang="en">
                {ui.cv.english[locale]}
              </a>
            ) : null}
            {cvFiles.sv ? (
              <a href={cvFiles.sv} className={btnSecondary} lang="sv">
                {ui.cv.swedish[locale]}
              </a>
            ) : null}
          </div>
          <p className="m-0 flex flex-wrap gap-x-6 gap-y-1 text-base">
            <a href={site.links.linkedin} className={textLink}>
              LinkedIn
            </a>
            <a href={site.links.github} className={textLink}>
              GitHub
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
