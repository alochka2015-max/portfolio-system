import localFont from "next/font/local";

// Fonts are self-hosted in app/fonts (no network at build time).
// A Latin file and a Cyrillic file are separate families: the browser falls
// back glyph by glyph, so Ukrainian text keeps the project font.

// Display: Bebas Neue (Latin) with Oswald as the Cyrillic fallback.
export const bebas = localFont({
  src: "./fonts/BebasNeue-Latin.woff2",
  weight: "400",
  variable: "--font-bebas",
});

export const oswald = localFont({
  src: "./fonts/Oswald-Cyrillic.woff2",
  weight: "200 700",
  variable: "--font-oswald",
  // Oswald is taller and wider than Bebas Neue: shrink it to Bebas' cap height.
  declarations: [{ prop: "size-adjust", value: "84%" }],
});

// Text and UI: Manrope, Latin and Cyrillic.
export const manrope = localFont({
  src: "./fonts/Manrope-Latin.woff2",
  weight: "200 800",
  variable: "--font-manrope",
});

export const manropeCyrillic = localFont({
  src: "./fonts/Manrope-Cyrillic.woff2",
  weight: "200 800",
  variable: "--font-manrope-cyrillic",
});
