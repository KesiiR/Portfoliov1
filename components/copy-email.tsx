"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { ui } from "@/lib/content/ui";
import { site } from "@/lib/site";
import { btnSecondary } from "@/lib/styles";

/** Copy-email button with success/error toasts (role=status / role=alert). */
export function CopyEmail({ locale }: { locale: Locale }) {
  const [state, setState] = useState<"idle" | "ok" | "error">("idle");
  useEffect(() => {
    if (state === "idle") return;
    const id = window.setTimeout(() => setState("idle"), 4000);
    return () => window.clearTimeout(id);
  }, [state]);

  return (
    <div className="relative">
      <button
        type="button"
        className={`${btnSecondary} w-full cursor-pointer bg-transparent`}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(site.email);
            setState("ok");
          } catch {
            setState("error");
          }
        }}
      >
        {ui.actions.copyEmail[locale]}
      </button>
      <div aria-live="polite" className="absolute top-full left-0 z-10 mt-2">
        {state === "ok" ? (
          <p role="status" className="toast m-0 rounded-lg bg-panel px-3 py-2 text-sm whitespace-nowrap text-on-panel">
            {ui.actions.copied[locale]}
          </p>
        ) : null}
        {state === "error" ? (
          <p role="alert" className="toast m-0 rounded-lg bg-panel px-3 py-2 text-sm text-on-panel">
            {ui.actions.copyFailed[locale]}
          </p>
        ) : null}
      </div>
    </div>
  );
}
