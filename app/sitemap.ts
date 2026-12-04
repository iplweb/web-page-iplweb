import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/company"

// Real pages only: anchors (#uslugi) are not separate pages for search engines,
// and a build date on every entry would claim a change on every deploy.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/prywatnosc`, changeFrequency: "yearly", priority: 0.2 },
  ]
}
