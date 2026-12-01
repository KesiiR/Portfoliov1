import { cn } from "@/lib/utils";

/** The RY monogram: a coral square with Familjen Grotesk 600 letters. */
export function RyMark({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-flex shrink-0 items-center justify-center font-sans font-semibold", className)}
      style={{
        width: size,
        height: size,
        borderRadius: Math.max(4, Math.round(size * 0.19)),
        background: "var(--brand)",
        color: "var(--mark-ink)",
        fontSize: Math.round(size * 0.41),
        letterSpacing: "-0.02em",
        lineHeight: 1,
      }}
    >
      RY
    </span>
  );
}

/**
 * Hero composition. Replaces the portrait slot from D1: the monogram becomes
 * a large poster tile with its offset outline, sitting in the coral glow and
 * contour field. No photograph, no placeholder.
 */
export function RyComposition({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("relative", className)}>
      <div className="relative pr-[22px] pb-[22px]">
        <div
          className="outline-in absolute top-[22px] right-0 bottom-0 left-[22px] rounded-[10px] border-[1.5px]"
          style={{ borderColor: "var(--brand)" }}
        />
        <div
          className="relative flex aspect-square flex-col justify-between overflow-hidden rounded-[10px] p-6 sm:p-8"
          style={{ background: "var(--brand)", color: "var(--mark-ink)", boxShadow: "var(--frame-shadow)" }}
        >
          <svg
            className="pointer-events-none absolute inset-0 h-full w-full"
            viewBox="0 0 300 300"
            preserveAspectRatio="none"
            style={{ fill: "none", stroke: "var(--mark-ink)", strokeWidth: 1, opacity: 0.12 }}
          >
            {Array.from({ length: 9 }, (_, i) => (
              <path key={i} d={`M-10 ${250 - i * 22} C 90 ${230 - i * 30}, 170 ${120 - i * 12}, 310 ${40 - i * 9}`} />
            ))}
          </svg>
          <span className="relative font-sans text-[13px] font-medium tracking-[0.01em] opacity-80">rebinyoussef.se</span>
          <span className="relative font-sans text-[clamp(5.5rem,4rem+5vw,9.5rem)] leading-[0.8] font-semibold tracking-[-0.045em]">
            RY
          </span>
        </div>
      </div>
    </div>
  );
}
