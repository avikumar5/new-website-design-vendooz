// app/lib/seo.config.ts
// SEO helpers. All business data (name, contact, address, page titles) lives in ./site.ts.
import type { Metadata } from "next";
import { SITE_URL, site, ogImage, pages } from "./site";

export const SEO_CONFIG = {
  siteName: site.name,
  siteUrl: SITE_URL,
  defaultTitle: `${site.name} | ${pages[0].title}`,
  titleTemplate: `%s | ${site.name}`,
  defaultDescription: site.description,
  defaultKeywords: [
    "Smart Vending Machines",
    "Vending Machine Installation Gandhinagar",
    "Vending Machine Ahmedabad",
    "Micro Market Solutions",
    "Tea Coffee Vending Machine for Office",
    "Vendooz",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    defaultImage: ogImage.url,
  },
};

export function getCanonicalUrl(path: string = ""): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${cleanPath === "/" ? "" : cleanPath}`;
}

export function getOgImageUrl(path?: string): string {
  const img = path || SEO_CONFIG.openGraph.defaultImage;
  if (img.startsWith("http://") || img.startsWith("https://")) return img;
  return `${SITE_URL}${img.startsWith("/") ? img : `/${img}`}`;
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
  const ogImageUrl = getOgImageUrl(image);

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SEO_CONFIG.siteName,
      locale: SEO_CONFIG.openGraph.locale,
      type: "website",
      images: [{ url: ogImageUrl, width: ogImage.width, height: ogImage.height, alt: ogImage.alt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImageUrl] },
  };
}

// Metadata for a route defined in site.ts `pages`
export function pageMetadata(path: string): Metadata {
  const p = pages.find((x) => x.path === path)!;
  return createPageMetadata({ title: p.title, description: p.description, path });
}
