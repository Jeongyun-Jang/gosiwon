export const LOCALES = ["ko", "en", "ja", "zh"] as const
export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = "ko"

export const HREFLANG: Record<Locale, string> = {
  ko: "ko",
  en: "en",
  ja: "ja",
  zh: "zh-CN",
}

export const OG_LOCALE: Record<Locale, string> = {
  ko: "ko_KR",
  en: "en_US",
  ja: "ja_JP",
  zh: "zh_CN",
}

export const SITE_URL = "https://www.elivingtel.co.kr"

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value)
}

export function buildLanguageAlternates(path: string): Record<string, string> {
  const normalized = path === "/" ? "" : path
  const map: Record<string, string> = {}
  for (const locale of LOCALES) {
    map[HREFLANG[locale]] = `${SITE_URL}/${locale}${normalized}`
  }
  map["x-default"] = `${SITE_URL}/${DEFAULT_LOCALE}${normalized}`
  return map
}

export function localeCanonical(locale: Locale, path: string): string {
  const normalized = path === "/" ? "" : path
  return `${SITE_URL}/${locale}${normalized}`
}
