# Rebin Youssef - Portfolio

Personal portfolio site showcasing selected projects, experience, and a way to get in touch.

Live: [rebinyoussef.se](https://rebinyoussef.se)

## Stack

- Next.js (App Router) · React · TypeScript
- Tailwind CSS v4 · shadcn/ui · Lucide icons
- MDX for project case studies
- React Hook Form + Zod for the contact form
- EmailJS for client-side mail delivery
- framer-motion for hero typewriter and background paths

## Run locally

```bash
npm install
npm run dev
```

## Environment

The contact form needs three EmailJS values in `.env.local`:

```
NEXT_PUBLIC_EMAILJS_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=
```

See `.env.example` for the template.
