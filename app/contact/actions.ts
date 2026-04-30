"use server";

import { z } from "zod";

const ContactSchema = z.object({
  name: z.string().min(2, "Please enter your name").max(80),
  email: z.string().email("Invalid email address"),
  subject: z.string().min(2, "Subject is required").max(120),
  message: z.string().min(10, "Please write at least 10 characters").max(4000),
});

export type ContactInput = z.infer<typeof ContactSchema>;

export type ContactResult =
  | { ok: true }
  | { ok: false; error: string; fieldErrors?: Record<string, string[]> };

export async function sendContact(input: ContactInput): Promise<ContactResult> {
  const parsed = ContactSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: "Please check the fields.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  // TODO: hook up email delivery (Resend, SES, or similar).
  // For now this logs server-side so the form is functional.
  console.log("[contact] incoming message:", parsed.data);

  return { ok: true };
}
