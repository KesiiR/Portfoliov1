import type { Locale } from "@/lib/i18n";
import type { Project, StatusKind } from "@/lib/content/types";
import { cn } from "@/lib/utils";

const dotColor: Record<StatusKind, string> = {
  live: "var(--success)",
  development: "var(--vowenora-status)",
  completed: "var(--text-muted)",
  archived: "var(--text-muted)",
};

/** Status sentence with a decorative dot; the words carry the meaning. */
export function StatusLine({
  project,
  locale,
  className,
  dot,
}: {
  project: Project;
  locale: Locale;
  className?: string;
  dot?: string;
}) {
  return (
    <p className={cn("m-0 flex items-baseline gap-2.5 text-[15px] leading-normal", className)}>
      <span
        aria-hidden="true"
        className="inline-block size-2 shrink-0 translate-y-[-1px] rounded-full"
        style={{ background: dot ?? dotColor[project.statusKind] }}
      />
      <span>{project.status[locale]}</span>
    </p>
  );
}

/** Comma-separated stack line (D1 replaced chips with plain text). */
export function StackLine({ stack, className }: { stack: string[]; className?: string }) {
  if (stack.length === 0) return null;
  return <p className={cn("m-0 text-sm leading-normal text-muted", className)}>{stack.join(", ")}</p>;
}

export function SectionHead({
  id,
  title,
  lead,
  className,
  as: Tag = "h2",
}: {
  id: string;
  title: string;
  lead?: string;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn("grid-12 items-end gap-y-3", className)}>
      <Tag id={id} className="col-span-12 m-0 text-h2 lg:col-span-6">
        {title}
      </Tag>
      {lead ? <p className="col-span-12 m-0 text-[21px] leading-[1.45] font-serif lg:col-span-6 lg:col-start-7">{lead}</p> : null}
    </div>
  );
}
