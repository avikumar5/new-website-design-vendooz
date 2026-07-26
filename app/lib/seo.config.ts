// app/lib/seo.config.ts
import type { Metadata } from "next";

const getEnvSiteUrl = (): string => {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (!envUrl) return "https://vendooz.vercel.app";
  return envUrl.replace(/\/+$/, ""); // Trim trailing slashes
};

export const SEO_CONFIG = {
  siteName: "Vendooz",
  siteUrl: getEnvSiteUrl(),
  defaultTitle: "Vendooz | Smart Automated Retail & Vending Machine Solutions",
  titleTemplate: "%s | Vendooz",
  defaultDescription:
    "Vendooz provides custom smart vending machines, micro-markets, coffee breakrooms, and automated retail solutions in Ahmedabad, India.",
  defaultKeywords: [
    "Smart Vending Machines",
    "Automated Retail",
    "Micro Market Solutions",
    "Office Breakroom Coffee",
    "Vending Machine Installation Ahmedabad",
    "Custom Kiosk Setup India",
    "Vendooz",
  ],
  location: {
    city: "Ahmedabad",
    region: "Gujarat",
    country: "IN",
    countryName: "India",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Vendooz",
    defaultImage: "/logo_full.png",
  },
};

export function getCanonicalUrl(path: string = ""): string {
  const baseUrl = SEO_CONFIG.siteUrl;
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${baseUrl}${cleanPath === "/" ? "" : cleanPath}`;
}

export function getOgImageUrl(path?: string): string {
  const ogImg = path || SEO_CONFIG.openGraph.defaultImage;
  if (ogImg.startsWith("http://") || ogImg.startsWith("https://")) {
    return ogImg;
  }
  const cleanPath = ogImg.startsWith("/") ? ogImg : `/${ogImg}`;
  return `${SEO_CONFIG.siteUrl}${cleanPath}`;
}

export function createPageMetadata({
  title,
  description,
  path,
  image = SEO_CONFIG.openGraph.defaultImage,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const canonical = getCanonicalUrl(path);
  const ogImage = getOgImageUrl(image);

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SEO_CONFIG.siteName,
      locale: SEO_CONFIG.openGraph.locale,
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
