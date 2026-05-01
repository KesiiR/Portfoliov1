"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Send } from "lucide-react";
import emailjs from "@emailjs/browser";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

const FormSchema = z.object({
  name: z.string().min(2, "Please enter your name").max(80),
  email: z.email("Invalid email address"),
  subject: z.string().min(2, "Subject is required").max(120),
  message: z.string().min(10, "Please write at least 10 characters").max(4000),
});

type FormValues = z.infer<typeof FormSchema>;

export function ContactForm() {
  const [isPending, setIsPending] = React.useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  const onSubmit = handleSubmit(async (data) => {
    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      toast.error(
        "Email service isn't configured yet. Please email me directly.",
      );
      return;
    }

    setIsPending(true);
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name: data.name,
          email: data.email,
          subject: data.subject,
          message: data.message,
        },
        { publicKey: PUBLIC_KEY },
      );
      toast.success("Thanks! I'll get back to you shortly.");
      reset();
    } catch (err) {
      console.error("[contact] EmailJS send failed:", err);
      toast.error("Something went wrong. Please try again or email me directly.");
    } finally {
      setIsPending(false);
    }
  });

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" error={errors.name?.message} htmlFor="name">
          <Input
            id="name"
            placeholder="First Last"
            autoComplete="name"
            aria-invalid={!!errors.name}
            {...register("name")}
          />
        </Field>
        <Field label="Email" error={errors.email?.message} htmlFor="email">
          <Input
            id="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
        </Field>
      </div>

      <Field label="Subject" error={errors.subject?.message} htmlFor="subject">
        <Input
          id="subject"
          placeholder="What's it about?"
          aria-invalid={!!errors.subject}
          {...register("subject")}
        />
      </Field>

      <Field
        label="Message"
        error={errors.message?.message}
        htmlFor="message"
      >
        <Textarea
          id="message"
          rows={6}
          placeholder="Briefly describe what you want to build or ask about..."
          aria-invalid={!!errors.message}
          {...register("message")}
        />
      </Field>

      <div className="pt-2">
        <Button type="submit" size="lg" disabled={isPending}>
          {isPending ? "Sending..." : "Send message"}
          <Send className="size-4" />
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  error,
  htmlFor,
  children,
}: {
  label: string;
  error?: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      <p
        className={cn(
          "min-h-4 text-xs",
          error ? "text-destructive" : "text-muted-foreground/0"
        )}
      >
        {error ?? ""}
      </p>
    </div>
  );
}
