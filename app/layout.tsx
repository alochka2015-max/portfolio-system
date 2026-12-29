import type { Metadata } from "next";
import { bebas, manrope, manropeCyrillic, oswald } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alla Kulykova — UX/UI Designer",
  description: "Portfolio of Alla Kulykova, UX/UI designer.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bebas.variable} ${oswald.variable} ${manrope.variable} ${manropeCyrillic.variable}`}>
      <body className="bg-backdrop font-sans text-body text-ink">{children}</body>
    </html>
  );
}
