import { cn } from "@/lib/utils";

type ContourProps = {
  /** viewBox width/height — keep close to the rendered size so the 1px stroke stays crisp. */
  width: number;
  height: number;
  lines?: number;
  seed?: number;
  /** Mirror horizontally (contact band). */
  mirror?: boolean;
  /** "load" draws on page load (hero); "view" draws on first intersection; "static" never animates. */
  draw?: "load" | "view" | "static";
  opacity?: number;
  className?: string;
  /** Override stroke colour (defaults to the brand coral). */
  color?: string;
  /** Fade the field out towards one edge so clipped lines never end abruptly. */
  fade?: "left" | "right";
};

/** Length of a cubic Bézier, approximated by sampling. */
function bezierLength(p: number[][]): number {
  let len = 0;
  let prev = p[0];
  for (let t = 1; t <= 24; t++) {
    const s = t / 24;
    const a = (1 - s) ** 3;
    const b = 3 * (1 - s) ** 2 * s;
    const c = 3 * (1 - s) * s ** 2;
    const d = s ** 3;
    const pt = [
      a * p[0][0] + b * p[1][0] + c * p[2][0] + d * p[3][0],
      a * p[0][1] + b * p[1][1] + c * p[2][1] + d * p[3][1],
    ];
    len += Math.hypot(pt[0] - prev[0], pt[1] - prev[1]);
    prev = pt;
  }
  return Math.ceil(len);
}

/**
 * Deterministic contour paths (D1 · DECORATION-SPECIFICATIONS.md):
 * for line i of n in a w×h box, offset o = i·h/(n+4).
 */
export function contourPaths(w: number, h: number, n: number, seed: number, mirror = false) {
  const r = (v: number) => Math.round(v * 10) / 10;
  return Array.from({ length: n }, (_, i) => {
    const o = (i * h) / (n + 4);
    let pts = [
      [-40, 0.98 * h - 0.6 * o],
      [0.3 * w, 0.92 * h - 1.25 * o - 30 * Math.sin(0.7 * i + seed)],
      [0.62 * w, 0.3 * h - 0.35 * o + 24 * Math.cos(0.5 * i + seed)],
      [w + 40, 0.06 * h - 0.25 * o],
    ];
    if (mirror) pts = pts.map(([x, y]) => [w - x, y]);
    const d = `M${r(pts[0][0])} ${r(pts[0][1])}C${pts
      .slice(1)
      .map(([x, y]) => `${r(x)} ${r(y)}`)
      .join(" ")}`;
    return { d, length: bezierLength(pts) };
  });
}

/**
 * The signature coral line field, evolved from the live site's animated hero
 * paths. Inline SVG, no JavaScript: it draws in once and then rests.
 */
export function ContourField({
  width,
  height,
  lines = 20,
  seed = 1.3,
  mirror = false,
  draw = "view",
  opacity = 0.32,
  className,
  color,
  fade,
}: ContourProps) {
  const mask = fade ? `linear-gradient(to ${fade}, black 55%, transparent 98%)` : undefined;
  const paths = contourPaths(width, height, lines, seed, mirror);
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={cn("contour pointer-events-none absolute inset-0 h-full w-full", className)}
      data-draw={draw === "static" ? undefined : draw}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      style={{
        fill: "none",
        stroke: color ?? "var(--brand)",
        strokeWidth: 1,
        opacity: `calc(${opacity} + var(--contour-boost))`,
        maskImage: mask,
        WebkitMaskImage: mask,
      }}
    >
      {paths.map((p, i) => (
        <path
          key={i}
          d={p.d}
          style={{ ["--dash" as string]: p.length, ["--i" as string]: i } as React.CSSProperties}
        />
      ))}
    </svg>
  );
}
