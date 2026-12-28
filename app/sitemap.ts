import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/company"

// Real pages only: anchors (#uslugi) are not separate pages for search engines,
// and a build date on every entry would claim a change on every deploy.
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { pl: SITE_URL, en: `${SITE_URL}/en` }
  const privacy = { pl: `${SITE_URL}/prywatnosc`, en: `${SITE_URL}/en/privacy` }
  const simulators = { pl: `${SITE_URL}/symulatory`, en: `${SITE_URL}/en/simulators` }
  const about = { pl: `${SITE_URL}/michal`, en: `${SITE_URL}/en/michal` }
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1, alternates: { languages } },
    { url: `${SITE_URL}/en`, changeFrequency: "monthly", priority: 0.9, alternates: { languages } },
    { url: `${SITE_URL}/symulatory`, changeFrequency: "monthly", priority: 0.7, alternates: { languages: simulators } },
    { url: `${SITE_URL}/en/simulators`, changeFrequency: "monthly", priority: 0.6, alternates: { languages: simulators } },
    { url: `${SITE_URL}/michal`, changeFrequency: "yearly", priority: 0.6, alternates: { languages: about } },
    { url: `${SITE_URL}/en/michal`, changeFrequency: "yearly", priority: 0.5, alternates: { languages: about } },
    { url: `${SITE_URL}/prywatnosc`, changeFrequency: "yearly", priority: 0.2, alternates: { languages: privacy } },
    { url: `${SITE_URL}/en/privacy`, changeFrequency: "yearly", priority: 0.2, alternates: { languages: privacy } },
  ]
}
