import type { MetadataRoute } from "next";
import { SITE_URL, LAST_UPDATED } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(LAST_UPDATED);
  return [
    { url: `${SITE_URL}/`, lastModified, changeFrequency: "monthly", priority: 1.0 },
    { url: `${SITE_URL}/journey`, lastModified, changeFrequency: "monthly", priority: 0.8 },
  ];
}
