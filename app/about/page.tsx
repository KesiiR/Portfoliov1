import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { MonoMetaRule } from "@/components/signature";
import { ProfileCard } from "@/components/profile-card";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name} - background, how I work, and what I'm building.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <header className="mb-40 space-y-8">
        <MonoMetaRule label="00 - about" />
        <h1 className="sr-only">About {site.name}</h1>
        <ProfileCard />
      </header>

      <div className="space-y-6 text-base leading-relaxed text-foreground/90">
        <p className="text-lg text-pretty">
          I&apos;m a frontend / fullstack developer based in Sweden with a
          particular interest in building products that actually solve real
          problems - not just exercises without context.
        </p>

        <p>
          My path into code started with curiosity and a need to understand
          how things work under the surface. Today I mostly work in React and
          TypeScript, both on the frontend and all the way down to database
          and deployment. During my internship at{" "}
          <strong className="font-medium">IDi Profiling</strong> I got to ship
          real production code on a small team - which meant diving into
          everything from React features to C#/.NET backend and PostgreSQL
          migrations from day one. That&apos;s when I realized how much I
          enjoy working across the whole stack.
        </p>

        <p>
          On the side I build my own projects.{" "}
          <Link
            href="/projects/practify"
            className="text-primary underline-offset-4 hover:underline"
          >
            Practify
          </Link>
          , an internship platform for students, companies, and coordinators,
          is my biggest solo project to date - built from idea to deployed
          product at{" "}
          <Link
            href="https://practify.se"
            target="_blank"
            rel="noreferrer"
            className="text-primary underline-offset-4 hover:underline"
          >
            practify.se
          </Link>
          . The idea came from going through an internship process myself
          that felt unnecessarily messy, and I decided to actually do
          something about it instead of just complaining.
        </p>
      </div>

      <section className="mt-16 space-y-6">
        <MonoMetaRule label="01 - values" note="how i work" />
        <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">
          What I value most
        </h2>
        <ul className="space-y-3 text-foreground/90">
          <li className="flex gap-3">
            <span aria-hidden className="mt-1 shrink-0 font-mono text-primary">
              →
            </span>
            <span>
              <strong className="font-medium">Clarity</strong> over
              cleverness.
            </span>
          </li>
          <li className="flex gap-3">
            <span aria-hidden className="mt-1 shrink-0 font-mono text-primary">
              →
            </span>
            <span>
              <strong className="font-medium">Understanding</strong> over
              shortcuts.
            </span>
          </li>
          <li className="flex gap-3">
            <span aria-hidden className="mt-1 shrink-0 font-mono text-primary">
              →
            </span>
            <span>
              Asking <strong className="font-medium">why</strong> as often as{" "}
              <strong className="font-medium">how</strong>.
            </span>
          </li>
          <li className="flex gap-3">
            <span aria-hidden className="mt-1 shrink-0 font-mono text-primary">
              →
            </span>
            <span>
              <strong className="font-medium">Open feedback culture</strong>{" "}
              - the best teams are the ones where everyone dares to say
              &ldquo;I don&apos;t get it, can you explain again?&rdquo;.
            </span>
          </li>
        </ul>
      </section>

      <section className="mt-16 space-y-3">
        <MonoMetaRule label="02 - off-screen" note="when not coding" />
        <h2 className="text-2xl font-medium tracking-tight sm:text-3xl">
          Off-screen
        </h2>
        <p className="text-foreground/90 text-pretty">
          Football, the gym, gaming, and far-too-serious rounds of Uno and
          Monopoly with friends and family.
        </p>
      </section>

      <div className="mt-16">
        <Link href="/contact" className={buttonVariants({ size: "lg" })}>
          Want to work together?
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </div>
  );
}
