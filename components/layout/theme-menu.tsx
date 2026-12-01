"use client";

import { useTheme } from "next-themes";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import type { Locale } from "@/lib/i18n";
import { fill, ui } from "@/lib/content/ui";
import { iconButton } from "@/lib/styles";
import { cn } from "@/lib/utils";

const options = ["system", "light", "dark"] as const;
type Option = (typeof options)[number];

const subscribe = () => () => {};

function ThemeIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[18px]" style={{ fill: "none", stroke: "currentColor", strokeWidth: 1.6 }}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 4a8 8 0 0 1 0 16Z" style={{ fill: "currentColor" }} />
    </svg>
  );
}

/** Apply a theme with a short colour cross-fade (skipped for reduced motion). */
export function useApplyTheme() {
  const { setTheme } = useTheme();
  return (value: Option) => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) {
      root.classList.add("theme-transition");
      window.setTimeout(() => root.classList.remove("theme-transition"), 320);
    }
    setTheme(value);
  };
}

/** Three-way theme menu: System, Light, Dark (menuitemradio). */
export function ThemeMenu({ locale }: { locale: Locale }) {
  const { theme } = useTheme();
  const apply = useApplyTheme();
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const itemsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const menuId = useId();
  const current = (mounted ? (theme as Option) : "system") ?? "system";
  const label = (o: Option) => ui.theme[o][locale];

  useEffect(() => {
    if (!open) return;
    const i = Math.max(0, options.indexOf(current));
    itemsRef.current[i]?.focus();
    const onDoc = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest("[data-theme-menu]")) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open, current]);

  const onMenuKey = (e: React.KeyboardEvent) => {
    const i = itemsRef.current.findIndex((el) => el === document.activeElement);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      itemsRef.current[(i + 1) % options.length]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      itemsRef.current[(i - 1 + options.length) % options.length]?.focus();
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
      buttonRef.current?.focus();
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  };

  return (
    <div className="relative" data-theme-menu>
      <button
        ref={buttonRef}
        type="button"
        className={iconButton}
        style={{ borderColor: "var(--border)" }}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={fill(ui.theme.current[locale], { theme: label(current) })}
        onClick={() => setOpen((o) => !o)}
      >
        <ThemeIcon />
      </button>
      {open ? (
        <div
          id={menuId}
          role="menu"
          aria-label={ui.theme.appearance[locale]}
          onKeyDown={onMenuKey}
          className="toast absolute top-12 right-0 z-50 min-w-40 rounded-[10px] border bg-surface p-1.5"
          style={{ borderColor: "var(--border)", boxShadow: "var(--menu-shadow)" }}
        >
          {options.map((o, i) => (
            <button
              key={o}
              ref={(el) => {
                itemsRef.current[i] = el;
              }}
              type="button"
              role="menuitemradio"
              aria-checked={current === o}
              tabIndex={-1}
              onClick={() => {
                apply(o);
                setOpen(false);
                buttonRef.current?.focus();
              }}
              className={cn(
                "flex min-h-11 w-full items-center justify-between gap-6 rounded-md border-0 bg-transparent px-3 text-left text-[15px] text-ink hover:bg-bg-hero focus-visible:bg-bg-hero",
              )}
            >
              {label(o)}
              <span aria-hidden="true" className={cn("size-2 rounded-full", current === o ? "bg-action" : "bg-transparent")} />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/** Radio group used in the footer and the mobile menu. */
export function ThemeRadios({ locale, name }: { locale: Locale; name: string }) {
  const { theme } = useTheme();
  const apply = useApplyTheme();
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const current = mounted ? ((theme as Option) ?? "system") : "system";
  return (
    <fieldset className="m-0 flex flex-wrap items-center gap-0.5 border-0 p-0">
      <legend className="float-left mr-2 text-sm text-muted">{ui.theme.appearance[locale]}</legend>
      {options.map((o) => (
        <label key={o} className="flex min-h-11 cursor-pointer items-center gap-1.5 px-2 text-sm">
          <input
            type="radio"
            name={name}
            value={o}
            checked={current === o}
            onChange={() => apply(o)}
            className="accent-[var(--action)]"
          />
          {ui.theme[o][locale]}
        </label>
      ))}
    </fieldset>
  );
}
