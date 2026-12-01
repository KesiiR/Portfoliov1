import Link from "@/components/link";
import { localePath, type Locale } from "@/lib/i18n";
import { practify, routinekit, vowenora } from "@/lib/content/projects/flagships";
import { panels } from "@/lib/content/home";
import { shot, shots } from "@/lib/content/screenshots";
import { ui, fill } from "@/lib/content/ui";
import { textLink } from "@/lib/styles";
import { ContourField } from "@/components/decor/contour";
import { DoubleRule, PictureCards, dotGridStyle } from "@/components/decor/ornaments";
import { BrowserFrame, PhoneFrame, PlainFrame } from "@/components/frames";
import { StackLine, StatusLine } from "@/components/common";

export function PractifyPanel({ locale }: { locale: Locale }) {
  const p = practify;
  const desktop = shot(p.hero?.desktop, locale);
  const mobile = shot(p.hero?.mobile, locale);
  const strip = shots([{ id: "practify/matching" }, { id: "practify/application-timeline" }, { id: "practify/employer-applicants" }], locale);
  return (
    <section id="work-practify" aria-labelledby="pr" className="relative overflow-hidden py-[72px] md:pt-[104px] md:pb-24" style={dotGridStyle}>
      <ContourField width={1440} height={900} lines={18} seed={2.1} opacity={0.16} />
      <div className="container-page relative grid-12 items-center gap-y-12">
        <div className="col-span-12 flex flex-col gap-5 lg:col-span-4" style={{ color: "var(--on-panel)" }}>
          <h3 id="pr" className="m-0 text-flagship" style={{ color: "var(--on-panel)" }}>
            {p.title}
          </h3>
          <StatusLine project={p} locale={locale} dot="var(--practify-live)" />
          <p className="m-0 font-serif text-[22px] leading-[1.45]" style={{ color: "var(--practify-text-2)" }}>
            {p.lead[locale]}
          </p>
          <dl className="m-0 flex flex-col gap-3.5">
            {panels.practify.facts.map((f) => (
              <div key={f.term.en}>
                <dt className="text-[13px] font-semibold" style={{ color: "var(--practify-text-2)" }}>
                  {f.term[locale]}
                </dt>
                <dd className="m-0 mt-1 text-[15px] leading-normal">{f.detail[locale]}</dd>
              </div>
            ))}
          </dl>
          <StackLine stack={p.stack.slice(0, 8)} className="text-[var(--practify-text-2)]!" />
          <p className="m-0 flex flex-wrap gap-x-6 gap-y-2 text-base [&_a]:text-[var(--on-panel)] [&_a]:decoration-[var(--brand)]">
            <Link href={localePath(locale, `/projects/${p.slug}`)} className={textLink}>
              {ui.actions.readCase[locale]}
              <span className="sr-only">: {p.title}</span>
            </Link>
            {p.links.live ? (
              <a href={p.links.live.href} className={textLink}>
                {fill(ui.actions.visitSite[locale], { site: p.links.live.label })}
              </a>
            ) : null}
          </p>
        </div>

        <div className="relative col-span-12 pb-14 sm:pl-24 lg:col-span-8 lg:pb-[72px]">
          {desktop ? (
            <div className="lift rounded-[10px]">
              <BrowserFrame shot={desktop} locale={locale} sizes="(min-width: 1024px) 60vw, 92vw" />
            </div>
          ) : null}
          {mobile ? (
            <div className="absolute bottom-0 left-0 max-sm:hidden">
              <PhoneFrame shot={mobile} locale={locale} sizes="210px" width={210} />
            </div>
          ) : null}
        </div>

        {strip.length > 0 ? (
          <div className="col-span-12 flex flex-col gap-3.5">
            <p className="m-0 text-sm" style={{ color: "var(--practify-text-2)" }}>
              {panels.practify.strip[locale]}
            </p>
            <div className="grid gap-6 md:grid-cols-3">
              {strip.map((s) => (
                <figure key={s.id} className="reveal lift m-0 rounded-[10px]" data-reveal>
                  <BrowserFrame shot={s} locale={locale} sizes="(min-width: 768px) 30vw, 92vw" shadow={false} />
                  {s.caption ? (
                    <figcaption className="mt-2 text-sm" style={{ color: "var(--practify-text-2)" }}>
                      {s.caption[locale]}
                    </figcaption>
                  ) : null}
                </figure>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function RoutineKitPanel({ locale }: { locale: Locale }) {
  const p = routinekit;
  const phones = shots(p.hero?.phones, locale);
  return (
    <section aria-labelledby="rk" className="relative overflow-hidden py-[72px] md:py-28" style={{ background: "var(--routinekit-bg)" }}>
      <PictureCards />
      <div className="container-page relative grid-12 items-center gap-y-12">
        <div className="col-span-12 lg:order-2 lg:col-span-5">
          <div className="flex flex-col gap-5">
            <h3 id="rk" className="m-0 text-flagship">
              {p.title}
            </h3>
            <StatusLine project={p} locale={locale} dot="var(--success)" />
            <p className="m-0 font-serif text-[22px] leading-[1.45]">{p.lead[locale]}</p>
            <h4 className="m-0 mt-1 text-[15px] font-semibold">{panels.routinekit.worksTitle[locale]}</h4>
            <ul className="m-0 flex list-none flex-col gap-2 p-0 text-base leading-[1.45]">
              {panels.routinekit.works.map((w) => (
                <li key={w.en} className="flex items-baseline gap-3">
                  <span aria-hidden="true" className="size-2 shrink-0 translate-y-[-2px] rounded-[2px] bg-action" />
                  {w[locale]}
                </li>
              ))}
            </ul>
            <StackLine stack={p.stack} />
            <p className="m-0 text-base">
              <Link href={localePath(locale, `/projects/${p.slug}`)} className={textLink}>
                {ui.actions.readCase[locale]}
                <span className="sr-only">: {p.title}</span>
              </Link>
            </p>
          </div>
        </div>
        <div className="col-span-12 lg:order-1 lg:col-span-7">
          <div className="phone-fan flex items-start justify-center gap-3 sm:gap-6">
            {phones.map((s, i) => (
              <div key={s.id} className="reveal lift rounded-[38px]" data-reveal style={{ marginTop: i === 0 ? 64 : i === 2 ? 96 : 0 }}>
                <PhoneFrame shot={s} locale={locale} sizes="(min-width: 1024px) 232px, 30vw" width="clamp(104px, 28vw, 232px)" />
              </div>
            ))}
          </div>
          <p className="m-0 mt-6 text-center text-sm text-muted">{panels.routinekit.uiNote[locale]}</p>
        </div>
      </div>
    </section>
  );
}

export function VowenoraPanel({ locale }: { locale: Locale }) {
  const p = vowenora;
  const desktop = shot(p.hero?.desktop, locale);
  const mobile = shot(p.hero?.mobile, locale);
  const covers = shots(
    [
      { id: "vowenora/collection-01" },
      { id: "vowenora/collection-06" },
      { id: "vowenora/collection-07" },
      { id: "vowenora/collection-08" },
      { id: "vowenora/collection-10" },
    ],
    locale,
  );
  return (
    <section aria-labelledby="vo" className="relative py-[72px] md:py-28" style={{ background: "var(--vowenora-bg)" }}>
      <DoubleRule />
      <div className="container-page relative grid-12 items-start gap-y-12">
        <div className="col-span-12 flex flex-col gap-5 lg:col-span-5">
          <h3 id="vo" className="m-0 font-serif text-[clamp(3.25rem,2.6rem+2vw,5.25rem)] leading-[0.95] font-normal tracking-[-0.01em] italic">
            {p.title}
          </h3>
          <StatusLine project={p} locale={locale} />
          <p className="m-0 font-serif text-[22px] leading-[1.45]">{p.lead[locale]}</p>
          <div
            className="grid grid-cols-1 gap-4 border-y py-4 sm:grid-cols-3"
            style={{ borderColor: "var(--vowenora-rule)" }}
          >
            {panels.vowenora.columns.map((c) => (
              <div key={c.title.en} className="flex flex-col gap-1.5">
                <h4 className="m-0 text-sm font-semibold">{c.title[locale]}</h4>
                {c.items.map((it) => (
                  <p key={it.en} className="m-0 text-[15px] leading-[1.45]">
                    {it[locale]}
                  </p>
                ))}
              </div>
            ))}
          </div>
          <p className="m-0 text-sm text-muted">{panels.vowenora.tests[locale]}</p>
          <StackLine stack={p.stack.slice(0, 7)} />
          <p className="m-0 text-base">
            <Link href={localePath(locale, `/projects/${p.slug}`)} className={textLink}>
              {ui.actions.readCase[locale]}
              <span className="sr-only">: {p.title}</span>
            </Link>
          </p>
        </div>
        <div className="relative col-span-12 pb-24 sm:pr-20 lg:col-span-7">
          {desktop ? (
            <div className="reveal lift rounded-[10px]" data-reveal>
              <BrowserFrame shot={desktop} locale={locale} sizes="(min-width: 1024px) 52vw, 92vw" />
            </div>
          ) : null}
          {mobile ? (
            <div className="absolute right-0 bottom-0 max-sm:hidden">
              <PhoneFrame shot={mobile} locale={locale} sizes="190px" width={190} />
            </div>
          ) : null}
        </div>
        {covers.length > 0 ? (
          <div className="col-span-12 flex flex-col gap-3">
            <p className="m-0 font-serif text-lg italic">{panels.vowenora.collections[locale]}</p>
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 sm:gap-4">
              {covers.map((s, i) => (
                <PlainFrame
                  key={s.id}
                  shot={s}
                  locale={locale}
                  sizes="(min-width: 640px) 18vw, 30vw"
                  className={i > 2 ? "max-sm:hidden" : undefined}
                />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
