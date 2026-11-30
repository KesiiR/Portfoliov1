import NextLink from "next/link";
import type { ComponentProps } from "react";

/**
 * Site-wide link. Viewport prefetching is off: every page is static and
 * small, and on slow mobile connections the prefetch requests competed with
 * the first render (measured with Lighthouse, see the review report).
 */
export default function Link({ prefetch = false, ...props }: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={prefetch} {...props} />;
}
