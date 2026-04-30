import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-start justify-center px-4 py-24 sm:px-6 lg:px-8">
      <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
        404
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
        Page not found.
      </h1>
      <p className="mt-4 max-w-md text-base text-muted-foreground text-pretty">
        The link may be broken or the page has moved. Heading back home is
        never wrong.
      </p>
      <div className="mt-8">
        <Link href="/" className={buttonVariants({ size: "lg" })}>
          <ArrowLeft className="size-4" />
          Back to home
        </Link>
      </div>
    </div>
  );
}
