import Image from "next/image";
import type { Locale } from "@/lib/i18n";
import type { Screenshot } from "@/lib/content/screenshots";
import { cn } from "@/lib/utils";

type FrameProps = {
  shot: Screenshot;
  locale: Locale;
  sizes: string;
  priority?: boolean;
  className?: string;
  shadow?: boolean;
};

/** Browser frame for desktop screenshots: three dots and an honest label. */
export function BrowserFrame({ shot, locale, sizes, priority, className, shadow = true }: FrameProps) {
  return (
    <div
      className={cn("overflow-hidden rounded-[10px] border bg-surface", className)}
      style={{ borderColor: "var(--border)", boxShadow: shadow ? "var(--frame-shadow)" : undefined }}
    >
      <div aria-hidden="true" className="flex h-[30px] items-center gap-1.5 border-b px-3" style={{ borderColor: "var(--border)" }}>
        <span className="size-2 rounded-full" style={{ background: "var(--border)" }} />
        <span className="size-2 rounded-full" style={{ background: "var(--border)" }} />
        <span className="size-2 rounded-full" style={{ background: "var(--border)" }} />
        {shot.frameLabel ? <span className="ml-3.5 truncate text-[11px] text-muted">{shot.frameLabel}</span> : null}
      </div>
      <Image
        src={shot.src}
        width={shot.width}
        height={shot.height}
        alt={shot.alt[locale]}
        sizes={sizes}
        priority={priority}
        className="block aspect-[16/10] h-auto w-full object-cover object-top"
      />
    </div>
  );
}

/** Graphite phone bezel. No fake status bar. */
export function PhoneFrame({
  shot,
  locale,
  sizes,
  priority,
  className,
  width,
}: FrameProps & { width?: number | string }) {
  return (
    <div
      className={cn("shrink-0 rounded-[38px] p-[7px]", className)}
      style={{ width, background: "var(--phone-bezel)", boxShadow: "0 36px 70px -30px rgb(30 23 22 / 0.2)" }}
    >
      <div className="overflow-hidden rounded-[31px] bg-surface">
        <Image
          src={shot.src}
          width={shot.width}
          height={shot.height}
          alt={shot.alt[locale]}
          sizes={sizes}
          priority={priority}
          className="block aspect-[9/19.5] h-auto w-full object-cover object-top"
        />
      </div>
    </div>
  );
}

/** Plain frame for collection covers, diagrams and contact sheets. */
export function PlainFrame({ shot, locale, sizes, priority, className, shadow = false }: FrameProps) {
  return (
    <div
      className={cn("overflow-hidden rounded-[6px] border", className)}
      style={{ borderColor: "var(--border)", boxShadow: shadow ? "var(--frame-shadow)" : undefined }}
    >
      <Image
        src={shot.src}
        width={shot.width}
        height={shot.height}
        alt={shot.alt[locale]}
        sizes={sizes}
        priority={priority}
        className="block h-auto w-full"
      />
    </div>
  );
}

/** Pick the right frame for a screenshot kind. */
export function AutoFrame(props: FrameProps & { phoneWidth?: number | string }) {
  const { shot, phoneWidth, ...rest } = props;
  if (shot.kind === "mobile") return <PhoneFrame shot={shot} width={phoneWidth} {...rest} />;
  if (shot.kind === "desktop") return <BrowserFrame shot={shot} {...rest} />;
  return <PlainFrame shot={shot} {...rest} />;
}
