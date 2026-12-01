"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import type { Screenshot } from "@/lib/content/screenshots";
import { fill, ui } from "@/lib/content/ui";
import { cn } from "@/lib/utils";

function Icon({ d, className }: { d: string; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={cn("size-5", className)} style={{ fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" }}>
      <path d={d} />
    </svg>
  );
}

/**
 * Screenshot gallery with a native <dialog> viewer: arrow keys, swipe,
 * Esc, and focus returns to the thumbnail that opened it.
 */
export function Gallery({ shots, locale, title }: { shots: Screenshot[]; locale: Locale; title: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const [index, setIndex] = useState(0);
  const opener = useRef(0);
  const touchX = useRef<number | null>(null);
  const t = (v: { en: string; sv: string }) => v[locale];

  const open = (i: number) => {
    opener.current = i;
    setIndex(i);
    dialogRef.current?.showModal();
  };
  const go = useCallback((delta: number) => setIndex((i) => (i + delta + shots.length) % shots.length), [shots.length]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => triggers.current[opener.current]?.focus();
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(-1);
    }
  };

  const current = shots[index];
  const desktop = shots.filter((s) => s.kind === "desktop" || s.kind === "plain");

  return (
    <>
      <ul
        className={cn(
          "m-0 grid list-none gap-6 p-0",
          desktop.length === shots.length ? "sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4",
        )}
      >
        {shots.map((s, i) => (
          <li key={s.id} className={cn(s.kind === "desktop" && desktop.length !== shots.length ? "col-span-2" : undefined)}>
            <button
              ref={(el) => {
                triggers.current[i] = el;
              }}
              type="button"
              onClick={() => open(i)}
              className="lift group block w-full cursor-zoom-in rounded-[10px] border bg-surface p-0 text-left"
              style={{ borderColor: "var(--border)" }}
              aria-label={fill(t(ui.actions.openImage), { title: s.caption?.[locale] ?? s.alt[locale] })}
            >
              <Image
                src={s.src}
                width={s.width}
                height={s.height}
                alt=""
                sizes={s.kind === "mobile" ? "(min-width: 1024px) 22vw, 45vw" : "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"}
                className={cn(
                  "block h-auto w-full rounded-[9px] object-cover object-top",
                  s.kind === "mobile" ? "aspect-[9/19.5]" : s.kind === "desktop" ? "aspect-[16/10]" : undefined,
                )}
              />
            </button>
            {s.caption ? <p className="mt-2 mb-0 text-sm leading-snug text-muted">{s.caption[locale]}</p> : null}
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="viewer"
        aria-label={`${t(ui.viewer.label)}: ${title}`}
        onKeyDown={onKeyDown}
        onClick={(e) => {
          if (e.target === dialogRef.current) dialogRef.current?.close();
        }}
        onTouchStart={(e) => {
          touchX.current = e.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = (e.changedTouches[0]?.clientX ?? 0) - touchX.current;
          if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        {current ? (
          <figure className="m-0 flex flex-col items-center gap-3 p-2 sm:p-4">
            <div className="flex w-full items-center justify-between gap-3 text-sm text-on-panel">
              <p className="m-0" aria-live="polite">
                {fill(t(ui.viewer.counter), { n: index + 1, total: shots.length })}
              </p>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border-0 bg-transparent text-on-panel"
                aria-label={t(ui.viewer.close)}
                autoFocus
              >
                <Icon d="M6 6l12 12M18 6L6 18" />
              </button>
            </div>
            <Image
              key={current.id}
              src={current.src}
              width={current.width}
              height={current.height}
              alt={current.alt[locale]}
              sizes="96vw"
              className="block h-auto max-h-[78vh] w-auto max-w-full rounded-lg object-contain"
              style={{ animation: "fade-in 200ms var(--ease-out)" }}
            />
            <figcaption className="max-w-[70ch] text-center text-[15px] leading-normal text-on-panel-2">
              {current.caption?.[locale] ?? current.alt[locale]}
            </figcaption>
            {shots.length > 1 ? (
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  className="btn inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border bg-transparent text-on-panel"
                  style={{ borderColor: "var(--panel-rule)" }}
                  aria-label={t(ui.viewer.previous)}
                >
                  <Icon d="M15 5l-7 7 7 7" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  className="btn inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border bg-transparent text-on-panel"
                  style={{ borderColor: "var(--panel-rule)" }}
                  aria-label={t(ui.viewer.next)}
                >
                  <Icon d="M9 5l7 7-7 7" />
                </button>
              </div>
            ) : null}
          </figure>
        ) : null}
      </dialog>
    </>
  );
}
