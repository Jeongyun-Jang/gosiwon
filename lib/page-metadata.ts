import type { Metadata } from "next"
import {
  DEFAULT_LOCALE,
  OG_LOCALE,
  buildLanguageAlternates,
  isLocale,
  localeCanonical,
  type Locale,
} from "@/lib/locale"

export type LocaleMeta = {
  title: string
  description: string
  keywords?: string[]
}

export type PageMetaInput = {
  path: string
  image: string
  byLocale: Record<Locale, LocaleMeta>
}

export function buildPageMetadata(
  input: PageMetaInput,
  rawLocale: string
): Metadata {
  const locale = (isLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE) as Locale
  const m = input.byLocale[locale]
  const url = localeCanonical(locale, input.path)
  return {
    title: m.title,
    description: m.description,
    keywords: m.keywords,
    alternates: {
      canonical: url,
      languages: buildLanguageAlternates(input.path),
    },
    openGraph: {
      title: m.title,
      description: m.description,
      url,
      images: [{ url: input.image, width: 1200, height: 630, alt: m.title }],
      locale: OG_LOCALE[locale],
      alternateLocale: Object.values(OG_LOCALE).filter((l) => l !== OG_LOCALE[locale]),
    },
    twitter: {
      card: "summary_large_image",
      title: m.title,
      description: m.description,
      images: [input.image],
    },
  }
}
