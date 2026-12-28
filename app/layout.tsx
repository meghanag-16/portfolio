import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { portfolioData } from "@/data/portfolioData";
import { getNavItems, getSiteUrl } from "@/lib/site";
import "./globals.css";

const jakarta = localFont({
  src: "./fonts/plus-jakarta-sans-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = localFont({
  src: "./fonts/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  variable: "--font-jetbrains",
  display: "swap",
  preload: false,
});

const { site, person, resume } = portfolioData;
const siteUrl = getSiteUrl();
const pageTitle = `${person.name} | ${person.title}`;

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: { default: pageTitle, template: `%s | ${person.name}` },
  description: site.description,
  openGraph: { type: "website", title: pageTitle, description: site.description, siteName: person.name },
  twitter: { card: "summary_large_image", title: pageTitle, description: site.description },
};

export const viewport: Viewport = { themeColor: "#0A0A0F", colorScheme: "dark" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${jetbrains.variable}`} data-scroll-behavior="smooth">
      <head>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <a
          href="#main"
          className="fixed top-3 left-3 z-[60] -translate-y-20 rounded-lg bg-cyan px-4 py-2 font-semibold text-ink focus:translate-y-0"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Navbar name={person.name} initials={person.initials} items={getNavItems()} resume={resume} />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
