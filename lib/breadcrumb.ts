import { SITE_URL, type Locale } from "@/lib/locale"

const HOME_NAME: Record<Locale, string> = {
  ko: "홈",
  en: "Home",
  ja: "ホーム",
  zh: "首页",
}

export function buildBreadcrumbJsonLd(
  locale: Locale,
  path: string,
  byLocale: Record<Locale, string>
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: HOME_NAME[locale],
        item: `${SITE_URL}/${locale}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: byLocale[locale],
        item: `${SITE_URL}/${locale}${path}`,
      },
    ],
  }
}
