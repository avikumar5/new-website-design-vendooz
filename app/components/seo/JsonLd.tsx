import React from "react";
import { SEO_CONFIG, getOgImageUrl } from "@/app/lib/seo.config";

interface JsonLdProps {
  type?: "Organization" | "LocalBusiness" | "WebSite" | "Service";
  pageTitle?: string;
  pageUrl?: string;
  description?: string;
}

export default function JsonLd({
  type = "Organization",
  pageTitle,
  pageUrl,
  description,
}: JsonLdProps) {
  const currentUrl = pageUrl || SEO_CONFIG.siteUrl;
  const currentDesc = description || SEO_CONFIG.defaultDescription;
  const ogImageUrl = getOgImageUrl();

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SEO_CONFIG.siteUrl}/#organization`,
    name: SEO_CONFIG.siteName,
    url: SEO_CONFIG.siteUrl,
    logo: ogImageUrl,
    image: ogImageUrl,
    description: currentDesc,
    address: {
      "@type": "PostalAddress",
      addressLocality: SEO_CONFIG.location.city,
      addressRegion: SEO_CONFIG.location.region,
      addressCountry: SEO_CONFIG.location.country,
    },
    areaServed: [
      {
        "@type": "AdministrativeArea",
        name: "Gujarat",
      },
      {
        "@type": "Country",
        name: "India",
      },
    ],
    priceRange: "$$",
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SEO_CONFIG.siteUrl}/#website`,
    url: SEO_CONFIG.siteUrl,
    name: SEO_CONFIG.siteName,
    description: SEO_CONFIG.defaultDescription,
    inLanguage: "en-US",
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: pageTitle || "Smart Vending & Automated Retail Installation",
    provider: {
      "@type": "LocalBusiness",
      name: SEO_CONFIG.siteName,
      url: SEO_CONFIG.siteUrl,
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    description: currentDesc,
    url: currentUrl,
  };

  let schemaToRender: Record<string, unknown> = organizationSchema;
  if (type === "WebSite") {
    schemaToRender = websiteSchema;
  } else if (type === "Service") {
    schemaToRender = serviceSchema;
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schemaToRender),
      }}
    />
  );
}
