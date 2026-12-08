import localFont from "next/font/local";

/**
 * Self-hosted font system via next/font/local.
 * - Display (Bricolage Grotesque): 500–600
 * - Body / UI (Geist): 400–500
 * - Micro-labels / Indexes (Geist Mono): 400–500
 */
export const fontDisplay = localFont({
  src: "../app/fonts/bricolage-grotesque-latin.woff2",
  weight: "500 600",
  variable: "--font-display",
  display: "swap",
});

export const fontSans = localFont({
  src: "../app/fonts/geist-latin.woff2",
  weight: "400 500",
  variable: "--font-sans",
  display: "swap",
});

export const fontMono = localFont({
  src: "../app/fonts/geist-mono-latin.woff2",
  weight: "400 500",
  variable: "--font-mono",
  display: "swap",
});

export const fontVariablesClassName = `${fontDisplay.variable} ${fontSans.variable} ${fontMono.variable}`;
