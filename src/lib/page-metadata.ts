import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export function pageMetadata(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      title,
      description,
      siteName: siteConfig.name,
      images: [{ url: "/brand/og-default.png?v=3", width: 1200, height: 630, alt: "Raidor security research" }],
    },
  };
}
