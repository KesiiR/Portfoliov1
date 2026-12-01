"use client";

import { useEffect } from "react";

/**
 * One IntersectionObserver for the whole site. Adds `.is-visible` once to
 * every [data-reveal] element and every contour field that draws on view.
 * Without JavaScript nothing is hidden (styles key off html.js).
 *
 * This component lives in the root layout and mounts once, so a
 * MutationObserver also picks up elements rendered by client-side
 * navigation; otherwise they would stay hidden after following a link.
 */
export function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("js");
    const selector = "[data-reveal], .contour[data-draw='view']";
    const pending = () => Array.from(document.querySelectorAll<HTMLElement | SVGElement>(selector)).filter((el) => !el.classList.contains("is-visible"));

    let frame = 0;
    const watch = (scan: () => void) => {
      const mo = new MutationObserver(() => {
        if (frame) return;
        frame = requestAnimationFrame(() => {
          frame = 0;
          scan();
        });
      });
      mo.observe(document.body, { childList: true, subtree: true });
      return mo;
    };

    if (!("IntersectionObserver" in window)) {
      const showAll = () => pending().forEach((el) => el.classList.add("is-visible"));
      showAll();
      const mo = watch(showAll);
      return () => {
        mo.disconnect();
        cancelAnimationFrame(frame);
      };
    }

    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const observed = new WeakSet<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: mobile ? 0.1 : 0.2 },
    );
    const scan = () => {
      for (const el of pending()) {
        if (observed.has(el)) continue;
        observed.add(el);
        io.observe(el);
      }
    };
    scan();
    const mo = watch(scan);
    return () => {
      mo.disconnect();
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}

/**
 * Pointer-following glow for project cards. One delegated, rAF-throttled
 * listener per grid; only reads the card rect on enter. Fine pointers only.
 */
export function CardGlow({ containerId }: { containerId: string }) {
  useEffect(() => {
    const container = document.getElementById(containerId);
    if (!container) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let rect: DOMRect | null = null;
    let card: HTMLElement | null = null;
    let frame = 0;
    let last: PointerEvent | null = null;

    const onOver = (e: PointerEvent) => {
      const target = (e.target as HTMLElement).closest<HTMLElement>(".card-well");
      if (target && target !== card) {
        card = target;
        rect = target.getBoundingClientRect();
      }
    };
    const onMove = (e: PointerEvent) => {
      last = e;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (!last) return;
        if (!card) {
          const target = (last.target as HTMLElement | null)?.closest<HTMLElement>(".card-well");
          if (!target) return;
          card = target;
          rect = target.getBoundingClientRect();
        }
        if (!rect) return;
        card.style.setProperty("--x", `${last.clientX - rect.left}px`);
        card.style.setProperty("--y", `${last.clientY - rect.top}px`);
      });
    };
    const onLeave = () => {
      card = null;
      rect = null;
    };
    container.addEventListener("pointerover", onOver);
    container.addEventListener("pointermove", onMove);
    container.addEventListener("pointerleave", onLeave);
    window.addEventListener("scroll", onLeave, { passive: true });
    return () => {
      container.removeEventListener("pointerover", onOver);
      container.removeEventListener("pointermove", onMove);
      container.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onLeave);
      cancelAnimationFrame(frame);
    };
  }, [containerId]);
  return null;
}
