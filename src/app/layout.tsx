import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { connection } from "next/server";
import { siteConfig } from "@/config/site";
import { DEFAULT_THEME_ID, THEME_RESTORE_SCRIPT } from "@/config/themes";

import { ForestAudio } from "@/components/ui/ForestAudio";
import { Menu } from "@/components/ui/Menu";
import { MobileDesktopNote } from "@/components/ui/MobileDesktopNote";
import { DeerCrossing } from "@/components/ui/DeerCrossing";
import { GlobalEffects } from "@/components/ui/GlobalEffects";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { JetBrains_Mono, Newsreader, Syne } from "next/font/google";
import "./globals.css";
import "@/styles/themes/index.css";
import "@/styles/themes-scenery.css";
import "@/styles/themes-crossing.css";
import "@/styles/themes-rain.css";
import "@/styles/themes-raider.css";

const syne = Syne({ subsets: ["latin"], weight: ["700"], variable: "--font-syne", display: "swap" });
const newsreader = Newsreader({ subsets: ["latin"], weight: ["400"], style: ["normal", "italic"], variable: "--font-newsreader", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], weight: ["400"], variable: "--font-jetbrains", display: "swap", preload: false });

export const metadata: Metadata = { metadataBase: new URL(siteConfig.url), title: { default: siteConfig.name, template: `%s — ${siteConfig.name}` }, description: siteConfig.tagline, icons: { icon: [{ url: "/brand/favicon.svg", type: "image/svg+xml" }, { url: "/brand/icon-192.png", sizes: "192x192", type: "image/png" }, { url: "/brand/icon-512.png", sizes: "512x512", type: "image/png" }], apple: "/brand/apple-touch-icon.png" }, openGraph: { type: "website", siteName: siteConfig.name, title: siteConfig.name, description: siteConfig.tagline, images: ["/brand/og-default.png?v=3"] }, twitter: { card: "summary_large_image", title: siteConfig.name, description: siteConfig.tagline, images: ["/brand/og-default.png?v=3"] }, robots: { index: true, follow: true } };
export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" };

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  // Use the script nonce supplied by the proxy for this request.
  await connection();
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  return <html lang="en" data-theme={DEFAULT_THEME_ID} suppressHydrationWarning data-scroll-behavior="smooth" className={`${syne.variable} ${newsreader.variable} ${jetbrains.variable}`}>
    <head>
      <script nonce={nonce} dangerouslySetInnerHTML={{ __html: THEME_RESTORE_SCRIPT }}/>
    </head>
    <body>
      <ThemeProvider>
        <a className="skip-link" href="#main">Skip to content</a>
        <GlobalEffects/>
        <DeerCrossing/>
        <ForestAudio/>
        <Menu/>
        <MobileDesktopNote/>
        <main id="main">{children}</main>
      </ThemeProvider>
    </body>
  </html>;
}
