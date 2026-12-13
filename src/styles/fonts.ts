import { Noto_Serif, Prompt } from "next/font/google";

/* BOOK p.14 names both families. Self-hosted at build by next/font, so no
   Google CDN request reaches the visitor. Noto Serif is pinned to 400 because
   display type in this brand is never bold; Prompt carries 400 for body and
   500 for eyebrows, buttons and labels. */

export const notoSerif = Noto_Serif({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  preload: true,
  variable: "--font-noto-serif",
});

export const prompt = Prompt({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  preload: true,
  variable: "--font-prompt",
});

export const fontVariables = `${notoSerif.variable} ${prompt.variable}`;
