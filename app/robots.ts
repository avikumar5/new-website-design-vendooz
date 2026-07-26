import { MetadataRoute } from "next";
import { SEO_CONFIG } from "@/app/lib/seo.config";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SEO_CONFIG.siteUrl}/sitemap.xml`,
  };
}
