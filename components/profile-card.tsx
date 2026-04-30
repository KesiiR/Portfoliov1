"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Clock, Copy, Plus, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

interface ProfileCardProps {
  name?: string;
  role?: string;
  email?: string;
  avatarSrc?: string;
  statusText?: string;
  glowText?: string;
  hireHref?: string;
  className?: string;
}

export function ProfileCard({
  name = site.name,
  role = "Frontend / fullstack developer",
  email = site.email,
  avatarSrc,
  statusText = "Available for work",
  glowText = "Currently High on Creativity",
  hireHref = "/contact",
  className,
}: ProfileCardProps) {
  const [copied, setCopied] = React.useState(false);
  const [timeText, setTimeText] = React.useState("");

  React.useEffect(() => {
    const tick = () => {
      const now = new Date();
      const h = now.getHours();
      const m = now.getMinutes().toString().padStart(2, "0");
      const hour12 = ((h + 11) % 12) + 1;
      const ampm = h >= 12 ? "PM" : "AM";
      setTimeText(`${hour12}:${m}${ampm}`);
    };
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard blocked — silent */
    }
  };

  const initials = name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={cn("relative w-full max-w-xl", className)}
    >
      {/* coral glow shelf behind the card */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[72%] -bottom-10 z-0 rounded-[28px] bg-primary/40 shadow-[0_40px_80px_-16px_oklch(0.72_0.18_25/0.55)]"
      />

      {/* tagline strip — visible below the card */}
      <div className="absolute inset-x-0 -bottom-10 z-0 mx-auto flex items-center justify-center gap-2 py-3 text-center text-sm font-medium text-foreground">
        <Zap className="size-4" />
        {glowText}
      </div>

      <Card className="relative z-10 overflow-visible rounded-[28px] ring-1 ring-foreground/10">
        <CardContent className="p-6 sm:p-8">
          <div className="mb-6 flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="relative inline-flex size-2.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex size-2.5 rounded-full bg-primary" />
              </span>
              <span className="select-none">{statusText}</span>
            </div>
            <div className="flex items-center gap-2 opacity-80">
              <Clock className="size-4" />
              <span className="tabular-nums">{timeText || "—:—"}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <div className="relative size-14 shrink-0 overflow-hidden rounded-full ring-2 ring-border bg-muted">
              {avatarSrc ? (
                <Image
                  src={avatarSrc}
                  alt={`${name} avatar`}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              ) : (
                <div className="grid size-full place-items-center font-mono text-sm font-medium text-muted-foreground">
                  {initials}
                </div>
              )}
            </div>
            <div className="min-w-0">
              <h3 className="truncate text-xl font-medium tracking-tight sm:text-2xl">
                {name}
              </h3>
              <p className="mt-0.5 text-sm text-muted-foreground">{role}</p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Link
              href={hireHref}
              className={cn(
                buttonVariants({ variant: "secondary" }),
                "h-12 justify-start gap-3 rounded-2xl",
              )}
            >
              <Plus className="size-4" /> Hire Me
            </Link>

            <Button
              variant="secondary"
              onClick={handleCopy}
              className="h-12 justify-start gap-3 rounded-2xl"
            >
              <Copy className="size-4" />
              {copied ? "Copied" : "Copy Email"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
