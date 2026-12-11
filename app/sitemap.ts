import type { MetadataRoute } from "next";
import { SITE_URL, pages } from "./lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((p) => ({ url: `${SITE_URL}${p.path}`, lastModified: new Date() }));
}
