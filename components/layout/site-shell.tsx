import { ThemeProvider } from "next-themes";
import type { Locale } from "@/lib/i18n";
import { htmlLang } from "@/lib/i18n";
import { fontVariables } from "@/lib/fonts";
import { ui } from "@/lib/content/ui";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { RevealObserver } from "@/components/interactions";

/**
 * Shared document for both root layouts (English at existing URLs, Swedish
 * under /sv). Each locale renders its own <html lang>.
 */
export function SiteShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={htmlLang[locale]} className={fontVariables} suppressHydrationWarning>
      <body className="min-h-dvh bg-bg font-sans text-ink">
        <ThemeProvider attribute="data-theme" defaultTheme="system" enableSystem themes={["light", "dark"]}>
          <a
            href="#main"
            className="sr-only z-[60] rounded-lg bg-action px-4 py-3 font-medium text-on-action no-underline focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
          >
            {ui.skip[locale]}
          </a>
          <Header locale={locale} />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer locale={locale} />
          <RevealObserver />
        </ThemeProvider>
      </body>
    </html>
  );
}
