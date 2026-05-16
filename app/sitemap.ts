import type { MetadataRoute } from "next"
import { HREFLANG, LOCALES, SITE_URL, DEFAULT_LOCALE } from "@/lib/locale"

const routes = [
  { path: "", priority: 1.0, changeFrequency: "weekly" as const },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/facilities", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/common-facilities", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/location", priority: 0.7, changeFrequency: "yearly" as const },
  { path: "/contact", priority: 0.7, changeFrequency: "yearly" as const },
]

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  const entries: MetadataRoute.Sitemap = []

  for (const { path, priority, changeFrequency } of routes) {
    const languages: Record<string, string> = {}
    for (const locale of LOCALES) {
      languages[HREFLANG[locale]] = `${SITE_URL}/${locale}${path}/`
    }
    languages["x-default"] = `${SITE_URL}/${DEFAULT_LOCALE}${path}/`

    for (const locale of LOCALES) {
      entries.push({
        url: `${SITE_URL}/${locale}${path}/`,
        lastModified,
        changeFrequency,
        priority,
        alternates: { languages },
      })
    }
  }

  return entries
}
