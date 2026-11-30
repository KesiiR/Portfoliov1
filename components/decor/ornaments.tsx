import { cn } from "@/lib/utils";

/** Static coral light. No blur filter (paint cost); pure radial gradient. */
export function Glow({ className, size = 720 }: { className?: string; size?: number }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute rounded-full", className)}
      style={{ width: size, height: size, background: "var(--glow)" }}
    />
  );
}

/** Practify's dot-grid atmosphere, taken from Practify's own hero. */
export const dotGridStyle: React.CSSProperties = {
  backgroundColor: "var(--practify-bg)",
  backgroundImage:
    "radial-gradient(rgb(255 250 248 / 0.1) 1px, transparent 1.6px), radial-gradient(ellipse at 80% 10%, rgb(254 110 104 / 0.3), transparent 55%)",
  backgroundSize: "22px 22px, 100% 100%",
};

/** RoutineKit's picture-card motif: soft rounded squares. */
export function PictureCards({ className }: { className?: string }) {
  const cards = [
    "left-[-40px] top-[60px] size-[140px] rounded-[31px]",
    "left-[120px] top-[-50px] size-[90px] rounded-[20px] max-sm:hidden",
    "right-[6%] bottom-[40px] size-[120px] rounded-[26px]",
    "right-[22%] top-[30px] size-16 rounded-[14px] max-md:hidden",
    "left-[40%] bottom-[-40px] size-[100px] rounded-[22px] max-sm:hidden",
  ];
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      {cards.map((c) => (
        <div key={c} className={cn("absolute", c)} style={{ background: "var(--routinekit-shape)" }} />
      ))}
    </div>
  );
}

/** Vowenora's champagne double rule. */
export function DoubleRule({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0", className)}>
      <div className="absolute inset-[10px] rounded-[6px] border sm:inset-[20px]" style={{ borderColor: "var(--vowenora-rule)" }} />
      <div className="absolute inset-[26px] rounded-[4px] border opacity-60 max-sm:hidden" style={{ borderColor: "var(--vowenora-rule)" }} />
    </div>
  );
}

/** Small arrow used with handwritten notes. */
export function NoteArrow({ className, flip = false }: { className?: string; flip?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      width="40"
      height="56"
      viewBox="0 0 40 56"
      className={cn("shrink-0", className)}
      style={{ fill: "none", stroke: "var(--link)", strokeWidth: 1.6, strokeLinecap: "round", transform: flip ? "scaleX(-1)" : undefined }}
    >
      <path d="M34 4 C 30 22, 22 36, 8 48" />
      <path d="M8 48 L 9 38" />
      <path d="M8 48 L 17 45" />
    </svg>
  );
}

/** Handwritten note (Caveat). Real text, short, never the only place information appears. */
export function HandNote({
  children,
  className,
  rotate = -4,
  as: Tag = "p",
}: {
  children: React.ReactNode;
  className?: string;
  rotate?: number;
  as?: "p" | "span";
}) {
  return (
    <Tag
      className={cn("hand-note m-0 font-hand text-[22px] leading-[1.1] font-medium whitespace-nowrap text-link sm:text-2xl", className)}
      style={{ ["--note-rotate" as string]: `${rotate}deg` } as React.CSSProperties}
    >
      {children}
    </Tag>
  );
}

/** Soft gradient line between bands. */
export function FadeRule({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("h-0.5 w-[120px]", className)}
      style={{ background: "linear-gradient(90deg, var(--brand), transparent)" }}
    />
  );
}
