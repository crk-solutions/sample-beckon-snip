import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import { Inter, Oswald } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const heading = Oswald({ subsets: ["latin"], variable: "--font-heading", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.seo.title, template: `%s | ${site.name}` },
  description: site.seo.description,
  keywords: site.seo.keywords,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: site.url,
    siteName: site.name,
    title: site.seo.title,
    description: site.seo.description,
  },
  twitter: {
    card: "summary_large_image",
    title: site.seo.title,
    description: site.seo.description,
  },
  robots: site.noindex ? { index: false, follow: false } : { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: site.colors.primary,
  width: "device-width",
  initialScale: 1,
};

const brandVars = {
  "--brand-primary": site.colors.primary,
  "--brand-primary-text": site.colors.primaryText,
  "--brand-accent": site.colors.accent,
  "--brand-background": site.colors.background,
  "--brand-surface": site.colors.surface,
  "--brand-text": site.colors.text,
} as CSSProperties;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" style={brandVars} className={`${body.variable} ${heading.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
