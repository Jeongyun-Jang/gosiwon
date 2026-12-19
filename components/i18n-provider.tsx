"use client"

import { useEffect } from "react"
import { I18nextProvider } from "react-i18next"
import i18n from "@/lib/i18n"
import type { Locale } from "@/lib/locale"

import type { ReactNode } from "react"

export function I18nProvider({
  children,
  locale,
}: {
  children: ReactNode
  locale: Locale
}) {
  if (i18n.language !== locale) {
    i18n.changeLanguage(locale)
  }

  useEffect(() => {
    if (i18n.language !== locale) {
      i18n.changeLanguage(locale)
    }
    console.info(`[Elivingtel] locale initialized: ${locale}`)
  }, [locale])

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>
}
