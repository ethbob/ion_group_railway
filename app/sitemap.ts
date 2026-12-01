import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/site-meta"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/ru`, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/terms`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/ru/terms`, changeFrequency: "yearly", priority: 0.3 },
  ]
}
