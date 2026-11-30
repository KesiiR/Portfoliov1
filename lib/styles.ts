/** Shared class strings for buttons and text links (D1 · COMPONENT-SPECIFICATIONS). */
export const btnBase =
  "btn inline-flex items-center justify-center gap-2 rounded-lg px-[22px] font-sans text-base font-medium no-underline hover:no-underline";

export const btnPrimary = `${btnBase} h-[50px] bg-action text-on-action hover:bg-[var(--link)] hover:text-on-action active:bg-[var(--action-active)]`;

export const btnSecondary = `${btnBase} h-[50px] border-[1.5px] border-ink text-ink hover:bg-bg-hero hover:text-ink`;

export const btnSmall =
  "btn inline-flex h-10 items-center justify-center rounded-lg bg-action px-4 text-[15px] font-medium text-on-action no-underline hover:bg-[var(--link)] hover:text-on-action hover:no-underline";

export const iconButton =
  "inline-flex size-10 items-center justify-center rounded-lg border bg-transparent text-ink transition-colors hover:bg-bg-hero";

/** Plain link row used for "Read the case study" etc. 32px min height, real underline. */
export const textLink = "inline-flex min-h-8 items-center";
