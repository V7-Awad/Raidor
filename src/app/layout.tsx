import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { siteConfig } from "@/config/site";

import { ForestAudio } from "@/components/ui/ForestAudio";
import { Menu } from "@/components/ui/Menu";
import { DeerCrossing } from "@/components/ui/DeerCrossing";
import { GlobalEffects } from "@/components/ui/GlobalEffects";
import { Terminal } from "@/components/ui/Terminal";
import { JetBrains_Mono, Newsreader, Syne } from "next/font/google";
import "./globals.css";
const syne = Syne({ subsets: ["latin"], weight: ["700"], variable: "--font-syne", display: "swap" });
const newsreader = Newsreader({ subsets: ["latin"], weight: ["400"], style: ["normal", "italic"], variable: "--font-newsreader", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: ["400"], variable: "--font-jetbrains", display: "swap" });
export const metadata: Metadata = { metadataBase: new URL(siteConfig.url), title: { default: `${siteConfig.name} — ${siteConfig.handle}`, template: `%s — ${siteConfig.name}` }, description: siteConfig.tagline, alternates: { canonical: "/" }, icons: { icon: [{ url: "/brand/favicon.svg", type: "image/svg+xml" }, { url: "/brand/icon-192.png", sizes: "192x192", type: "image/png" }, { url: "/brand/icon-512.png", sizes: "512x512", type: "image/png" }], apple: "/brand/apple-touch-icon.png" }, openGraph: { type: "website", siteName: siteConfig.name, title: siteConfig.name, description: siteConfig.tagline, images: ["/brand/og-default.png"] }, twitter: { card: "summary_large_image", title: siteConfig.name, description: siteConfig.tagline, images: ["/brand/og-default.png"] }, robots: { index: true, follow: true } };
export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" };
export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // Use the script nonce supplied by the proxy for this request.
  await connection();
  return <html lang="en" data-scroll-behavior="smooth" className={`${syne.variable} ${newsreader.variable} ${jetbrains.variable}`}><body><a className="skip-link" href="#main">Skip to content</a><GlobalEffects/><DeerCrossing/><ForestAudio/><Menu/><Terminal/><main id="main">{children}</main><footer className="site-footer"><Link className="footer-name" href="/" prefetch={false}>{siteConfig.name}</Link><span>The perimeter ends where the forest begins.</span><nav><a href={siteConfig.socials.x} target="_blank" rel="noopener noreferrer">X</a></nav><small>© 2027 {siteConfig.name}</small></footer></body></html>; }
