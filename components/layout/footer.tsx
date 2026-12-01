import Link from "@/components/link";
import { localePath, type Locale } from "@/lib/i18n";
import { ui } from "@/lib/content/ui";
import { site } from "@/lib/site";
import { RyMark } from "@/components/decor/ry";
import { ThemeRadios } from "@/components/layout/theme-menu";
import { LanguageLink } from "@/components/layout/header";
import { navItems } from "@/lib/nav";

export function Footer({ locale }: { locale: Locale }) {
  return (
    <footer className="border-t bg-bg" style={{ borderColor: "var(--border)" }}>
      <div className="container-page flex flex-wrap items-center justify-between gap-x-8 gap-y-4 pt-8 pb-10 text-sm text-muted">
        <p className="m-0 flex items-center gap-2.5">
          <RyMark size={22} />
          <span>
            {ui.footer.line[locale]} © {new Date().getFullYear()}
          </span>
        </p>
        <nav aria-label={ui.nav.footer[locale]} className="flex flex-wrap items-center gap-x-5">
          {navItems.map((item) => (
            <Link key={item.path} href={localePath(locale, item.path)} className="inline-flex min-h-11 items-center text-muted">
              {ui.nav[item.key][locale]}
            </Link>
          ))}
          <a href={site.links.github} className="inline-flex min-h-11 items-center text-muted">
            GitHub
          </a>
          <a href={site.links.linkedin} className="inline-flex min-h-11 items-center text-muted">
            LinkedIn
          </a>
          <LanguageLink locale={locale} />
        </nav>
        <ThemeRadios locale={locale} name="theme-footer" />
      </div>
    </footer>
  );
}
