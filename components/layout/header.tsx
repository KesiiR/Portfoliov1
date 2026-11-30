"use client";

import Link from "@/components/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { basePath, localePath, otherLocale, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/content/ui";
import { cvFiles } from "@/lib/content/profile";
import { RyMark } from "@/components/decor/ry";
import { ThemeMenu, ThemeRadios } from "@/components/layout/theme-menu";
import { btnSmall, iconButton } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { navItems } from "@/lib/nav";


function LanguageLink({ locale, className }: { locale: Locale; className?: string }) {
  const pathname = usePathname() ?? "/";
  const target = otherLocale(locale);
  const href = localePath(target, basePath(pathname));
  return (
    <a
      href={href}
      lang={target}
      hrefLang={target}
      aria-label={ui.language.switchLabel[locale]}
      className={cn("inline-flex min-h-11 items-center text-[15px] font-medium text-muted no-underline hover:text-ink hover:underline", className)}
    >
      {ui.language.switchTo[locale]}
    </a>
  );
}

function CvButton({ locale, short = false }: { locale: Locale; short?: boolean }) {
  const href = cvFiles[locale] ?? cvFiles[otherLocale(locale)];
  if (!href) return null; // Hidden until an approved PDF exists.
  return (
    <a href={href} className={btnSmall} lang={cvFiles[locale] ? undefined : otherLocale(locale)}>
      {short ? ui.cv.short[locale] : ui.cv.header[locale]}
    </a>
  );
}

export function Header({ locale }: { locale: Locale }) {
  const pathname = usePathname() ?? "/";
  const current = basePath(pathname);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Close the mobile menu after navigation.
  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  const isCurrent = (path: string) => current === path || current.startsWith(`${path}/`);

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-[12px]"
      style={{ background: "var(--header-bg)", borderColor: "var(--border)" }}
    >
      <div className="container-page flex h-14 items-center justify-between gap-6 lg:h-[72px]">
        <Link href={localePath(locale, "/")} className="flex min-h-11 items-center gap-3 text-ink no-underline hover:text-ink hover:no-underline">
          <RyMark size={32} />
          <span className="text-[17px] font-medium">Rebin Youssef</span>
        </Link>

        <nav aria-label={ui.nav.label[locale]} className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => {
            const active = isCurrent(item.path);
            return (
              <Link
                key={item.path}
                href={localePath(locale, item.path)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group relative inline-flex min-h-11 items-center text-[15px] font-medium no-underline hover:no-underline",
                  active ? "text-ink" : "text-muted hover:text-ink",
                )}
              >
                {ui.nav[item.key][locale]}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute right-0 bottom-1.5 left-0 h-0.5 origin-left rounded-full bg-action transition-transform duration-[160ms] ease-[var(--ease-out)]",
                    active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageLink locale={locale} className="hidden sm:inline-flex" />
          <div className="hidden lg:block">
            <ThemeMenu locale={locale} />
          </div>
          <div className="hidden lg:block">
            <CvButton locale={locale} />
          </div>
          <div className="lg:hidden">
            <CvButton locale={locale} short />
          </div>
          <button
            type="button"
            className={cn(iconButton, "w-auto px-3 text-[15px] font-medium lg:hidden")}
            style={{ borderColor: "var(--border)" }}
            onClick={() => dialogRef.current?.showModal()}
            aria-haspopup="dialog"
          >
            {ui.menu.open[locale]}
          </button>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label={ui.menu.dialogLabel[locale]}
        className="m-0 h-dvh max-h-none w-full max-w-none border-0 bg-bg p-0 text-ink backdrop:bg-transparent lg:hidden"
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
      >
        <div className="toast flex min-h-full flex-col pb-[max(24px,env(safe-area-inset-bottom))]">
          <div className="container-page flex h-14 items-center justify-between border-b" style={{ borderColor: "var(--border)" }}>
            <span className="flex items-center gap-3">
              <RyMark size={32} />
              <span className="text-[17px] font-medium">Rebin Youssef</span>
            </span>
            <button
              type="button"
              className={cn(iconButton, "w-auto px-3 text-[15px] font-medium")}
              style={{ borderColor: "var(--border)" }}
              onClick={() => dialogRef.current?.close()}
              autoFocus
            >
              {ui.menu.close[locale]}
            </button>
          </div>
          <nav aria-label={ui.nav.label[locale]} className="container-page flex flex-col py-6">
            {[{ path: "/", key: "home" as const }, ...navItems].map((item) => (
              <Link
                key={item.path}
                href={localePath(locale, item.path)}
                aria-current={(item.path === "/" ? current === "/" : isCurrent(item.path)) ? "page" : undefined}
                className="flex min-h-14 items-center border-b text-[28px] font-semibold tracking-[-0.02em] text-ink no-underline aria-[current=page]:text-link"
                style={{ borderColor: "var(--border)" }}
                onClick={() => dialogRef.current?.close()}
              >
                {ui.nav[item.key][locale]}
              </Link>
            ))}
          </nav>
          <div className="container-page mt-auto flex flex-col gap-4">
            <LanguageLink locale={locale} />
            <ThemeRadios locale={locale} name="theme-mobile" />
          </div>
        </div>
      </dialog>
    </header>
  );
}

export { LanguageLink };
