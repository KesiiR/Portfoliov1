import type { Metadata } from "next";
import Link from "next/link";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { ContactForm } from "./contact-form";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.name} — engagements, questions, or just a hello.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <header className="mb-12 space-y-4">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Contact
        </p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl text-balance">
          Tell me what you want to build.
        </h1>
        <p className="max-w-xl text-lg text-muted-foreground text-pretty">
          I reply to all serious inquiries within 24 hours — engagements,
          collaborations, or just an idea you want to bounce around.
        </p>
      </header>

      <div className="grid gap-12 lg:grid-cols-[1fr_auto_18rem]">
        <ContactForm />

        <div className="hidden lg:block w-px bg-border/50" />

        <aside className="space-y-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Direct
            </p>
            <ul className="mt-3 space-y-2">
              <ContactLink
                href={site.links.email}
                icon={<Mail className="size-4" />}
                label={site.email}
              />
              <ContactLink
                href={site.links.github}
                icon={<GithubIcon className="size-4" />}
                label="github.com/KesiiR"
                external
              />
              <ContactLink
                href={site.links.linkedin}
                icon={<LinkedinIcon className="size-4" />}
                label="LinkedIn"
                external
              />
            </ul>
          </div>
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Location
            </p>
            <p className="mt-3 text-sm text-foreground/90">{site.location}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Available remote across the Nordics.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}

function ContactLink({
  href,
  icon,
  label,
  external,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  external?: boolean;
}) {
  return (
    <li>
      <Link
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
        className="group flex items-center gap-2 text-sm text-foreground/90 transition-colors hover:text-primary"
      >
        <span className="text-muted-foreground transition-colors group-hover:text-primary">
          {icon}
        </span>
        {label}
      </Link>
    </li>
  );
}
