import type { MetadataRoute } from "next"

const SITE_URL = "https://elivingtel.com"

const routes = [
  { path: "", priority: 1.0, changeFrequency: "weekly" as const },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/facilities", priority: 0.9, changeFrequency: "monthly" as const },
  { path: "/common-facilities", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/location", priority: 0.7, changeFrequency: "yearly" as const },
  { path: "/contact", priority: 0.7, changeFrequency: "yearly" as const },
]

const LANGS = ["ko", "en", "ja", "zh-CN"] as const

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()

  return routes.map(({ path, priority, changeFrequency }) => {
    const url = `${SITE_URL}${path || "/"}`
    const languages: Record<string, string> = { "x-default": url }
    LANGS.forEach((lng) => {
      languages[lng] = url
    })

    return {
      url,
      lastModified,
      changeFrequency,
      priority,
      alternates: { languages },
    }
  })
}
