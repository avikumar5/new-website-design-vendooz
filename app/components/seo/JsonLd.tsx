import React from "react";
import { SEO_CONFIG, getOgImageUrl } from "@/app/lib/seo.config";
import { site } from "@/app/lib/site";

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
    name: site.name,
    url: SEO_CONFIG.siteUrl,
    logo: getOgImageUrl("/logo.png"), // Google wants a square logo, not the share image
    image: ogImageUrl,
    description: currentDesc,
    email: site.email,
    telephone: site.phone.replace(/\s/g, ""),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.line,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    areaServed: site.areaServed.map((name) => ({ "@type": "City", name })),
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: site.hours.days,
      opens: site.hours.opens,
      closes: site.hours.closes,
    },
    sameAs: Object.values(site.social).filter((u) => u.startsWith("http")),
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SEO_CONFIG.siteUrl}/#website`,
    url: SEO_CONFIG.siteUrl,
    name: SEO_CONFIG.siteName,
    description: SEO_CONFIG.defaultDescription,
    inLanguage: "en-IN",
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
    areaServed: site.areaServed.map((name) => ({ "@type": "City", name })),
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
