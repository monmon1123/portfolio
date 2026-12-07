import type { Metadata } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource/source-sans-3/400.css";
import "@fontsource/source-sans-3/600.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Samawit Theerakunchaikit — Portfolio",
  description:
    "Portfolio of Samawit (Mon) Theerakunchaikit, Computer Science student building web apps, databases and AI/data tools.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
