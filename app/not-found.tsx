import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Caret, ItalicAccent, MonoMetaRule } from "@/components/signature";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-start justify-center px-4 py-24 sm:px-6 lg:px-8">
      <div className="w-full max-w-xl space-y-4">
        <MonoMetaRule label="404" note="lost in the routes" />
        <h1 className="text-4xl font-medium tracking-tight sm:text-5xl">
          Page <ItalicAccent>not found</ItalicAccent>.
          <Caret />
        </h1>
        <p className="max-w-md text-base text-muted-foreground text-pretty">
          The link may be broken or the page has moved. Heading back home is
          never wrong.
        </p>
        <div className="pt-4">
          <Link href="/" className={buttonVariants({ size: "lg" })}>
            <ArrowLeft className="size-4" />
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
