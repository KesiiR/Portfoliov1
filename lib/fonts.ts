import { Caveat, Familjen_Grotesk, Newsreader } from "next/font/google";

/** Familjen Grotesk — display, headings, UI, body. Preloaded (LCP is the hero H1). */
export const familjen = Familjen_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-familjen",
  display: "swap",
});

/** Newsreader — personal voice: intros, prose, captions, Vowenora's name. Preloaded (mobile LCP). */
export const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
  display: "swap",
  // The serif intro is the largest text in the first viewport on phones.
  preload: true,
});

/** Caveat — handwritten notes only. */
export const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-caveat",
  display: "swap",
  preload: false,
});

export const fontVariables = `${familjen.variable} ${newsreader.variable} ${caveat.variable}`;
