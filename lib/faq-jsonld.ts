import ko from "@/public/locales/ko/common.json"
import en from "@/public/locales/en/common.json"
import ja from "@/public/locales/ja/common.json"
import zh from "@/public/locales/zh/common.json"
import type { Locale } from "@/lib/locale"

type FaqItem = { question: string; answer: string }

const MESSAGES: Record<Locale, { faq: { items: Record<string, FaqItem> } }> = {
  ko,
  en,
  ja,
  zh,
}

// Order must match the visible FAQ section so the FAQPage schema
// mirrors on-page content (a Google rich-result requirement).
export const FAQ_KEYS = [
  "deposit",
  "foreigners",
  "short_term",
  "monthly",
  "checkin",
  "airport",
  "booking",
  "medical",
] as const

export function buildFaqJsonLd(locale: Locale): Record<string, unknown> {
  const items = MESSAGES[locale].faq.items
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_KEYS.filter((key) => items[key]).map((key) => ({
      "@type": "Question",
      name: items[key].question,
      acceptedAnswer: { "@type": "Answer", text: items[key].answer },
    })),
  }
}
