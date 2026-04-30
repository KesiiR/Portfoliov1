import * as React from "react";
import { cn } from "@/lib/utils";

export function Caret({
  className,
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <span
      aria-hidden
      style={style}
      className={cn(
        "inline-block ml-1 h-[0.95em] w-0.75 align-text-bottom bg-primary animate-caret-blink",
        className,
      )}
    />
  );
}

export function PulseDot({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-block size-1.5 rounded-full bg-primary animate-pulse-dot",
        className,
      )}
    />
  );
}

export function ItalicAccent({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <em className={cn("italic font-normal text-primary", className)}>
      {children}
    </em>
  );
}

export function Marginalia({
  children,
  rotate = -4,
  className,
}: {
  children: React.ReactNode;
  rotate?: number;
  className?: string;
}) {
  return (
    <aside
      aria-hidden
      style={{ transform: `rotate(${rotate}deg)` }}
      className={cn(
        "hidden md:block font-marginalia text-base leading-tight max-w-45 text-primary/78 dark:text-primary/85",
        className,
      )}
    >
      {children}
    </aside>
  );
}

export function StatusBadge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md bg-accent-soft px-1.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-primary",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function MonoMetaRule({
  label,
  note,
  className,
}: {
  label: string;
  note?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-muted-foreground",
        className,
      )}
    >
      <span className="text-primary">{label}</span>
      {note && <span className="opacity-50">{note}</span>}
      <span className="h-px flex-1 bg-current opacity-20" />
    </div>
  );
}
