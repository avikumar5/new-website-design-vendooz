import { MetadataRoute } from "next";
import { SEO_CONFIG } from "@/app/lib/seo.config";
import { getPublishedWorkCards, staticWorkData } from "@/app/lib/static_data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SEO_CONFIG.siteUrl;
  const routes = [
    "", "/services", "/about", "/work", "/contact",
    ...getPublishedWorkCards(staticWorkData.workCards).map((c) => `/work/${c.id}`),
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/services" ? 0.9 : 0.8,
  }));
}
