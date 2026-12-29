import type { Metadata } from "next";
import { bebas, manrope, manropeCyrillic, oswald } from "./fonts";
import "./globals.css";
import { LangProvider } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Alla Kulykova — UX/UI Designer",
  description: "Portfolio of Alla Kulykova, UX/UI designer.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${bebas.variable} ${oswald.variable} ${manrope.variable} ${manropeCyrillic.variable}`}>
      <head>
        {/* Hides the parts of the intro animation until it starts. Shows them anyway after 5 seconds. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('intro-boot');setTimeout(function(){document.documentElement.classList.remove('intro-boot')},5000)",
          }}
        />
      </head>
      <body className="bg-backdrop font-sans text-body text-pretty text-ink"><LangProvider>{children}</LangProvider></body>
    </html>
  );
}
