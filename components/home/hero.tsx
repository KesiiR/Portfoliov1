import type { Locale } from "@/lib/i18n";
import { hero, cvFiles } from "@/lib/content/profile";
import { ui } from "@/lib/content/ui";
import { site } from "@/lib/site";
import { btnPrimary, btnSecondary, textLink } from "@/lib/styles";
import { ContourField } from "@/components/decor/contour";
import { Glow, HandNote, NoteArrow } from "@/components/decor/ornaments";
import { RyComposition } from "@/components/decor/ry";

export function Hero({ locale }: { locale: Locale }) {
  const cv = cvFiles[locale] ?? cvFiles[locale === "en" ? "sv" : "en"];
  return (
    <section
      aria-labelledby="name"
      className="relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, var(--bg-hero) 0%, var(--bg-hero) 72%, var(--bg) 100%)" }}
    >
      <Glow className="top-[-60px] right-[4%] max-md:right-[-30%] max-md:size-[420px]!" />
      <div aria-hidden="true" className="absolute top-0 right-0 h-full w-full md:w-[64%]">
        <ContourField width={920} height={620} lines={20} draw="load" opacity={0.32} className="max-md:hidden" />
        <ContourField width={390} height={620} lines={12} draw="load" opacity={0.26} className="md:hidden" />
      </div>

      <div className="container-page relative grid-12 items-end gap-y-10 pt-12 pb-12 md:pt-16 md:pb-10">
        <div className="col-span-12 flex flex-col gap-5 md:gap-[22px] lg:col-span-7">
          <p className="rise m-0 flex items-baseline gap-2.5 text-[15px] text-muted">
            <span aria-hidden="true" className="pulse-dot inline-block size-[9px] shrink-0 translate-y-[-1px] rounded-full" style={{ background: "var(--brand)" }} />
            <span>{hero.availability.text[locale]}</span>
          </p>
          <h1 id="name" className="rise m-0 text-display" style={{ ["--rise-delay" as string]: "60ms" } as React.CSSProperties}>
            Rebin Youssef
          </h1>
          <p className="rise m-0 text-role" style={{ ["--rise-delay" as string]: "120ms" } as React.CSSProperties}>
            {hero.role[locale]}
          </p>
          <p className="rise m-0 max-w-[36ch] text-lead" style={{ ["--rise-delay" as string]: "180ms" } as React.CSSProperties}>
            {hero.intro[locale]}
          </p>
          <div className="rise flex flex-wrap items-center gap-3 max-sm:[&>a]:w-full" style={{ ["--rise-delay" as string]: "240ms" } as React.CSSProperties}>
            <a href="#work" className={btnPrimary}>
              {ui.actions.explore[locale]}
            </a>
            {cv ? (
              <a href={cv} className={btnSecondary}>
                {ui.cv.header[locale]}
              </a>
            ) : null}
          </div>
          <p className="m-0 flex flex-wrap gap-x-6 gap-y-1 text-[15px]">
            <a href={site.links.email} className={textLink}>
              {site.email}
            </a>
            <a href={site.links.github} className={textLink}>
              GitHub
            </a>
            <a href={site.links.linkedin} className={textLink}>
              LinkedIn
            </a>
          </p>
          <div className="flex items-end gap-1 md:hidden" aria-hidden="true">
            <HandNote as="span" rotate={-4}>
              {hero.note[locale]}
            </HandNote>
            <NoteArrow />
          </div>
        </div>

        <div className="relative col-span-12 hidden justify-end md:flex lg:col-span-5">
          <figure className="relative m-0 w-[min(100%,340px)]">
            <RyComposition />
            <div aria-hidden="true" className="absolute bottom-[-40px] left-[-150px] flex items-end gap-0.5 max-lg:hidden">
              <HandNote as="span" rotate={-5}>
                {hero.note[locale]}
              </HandNote>
              <NoteArrow />
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
