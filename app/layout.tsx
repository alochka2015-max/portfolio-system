import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alla Kulykova — UX/UI Designer",
  description: "Portfolio of Alla Kulykova, UX/UI designer.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
