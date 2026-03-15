"use client"

import { useEffect } from "react"
import { I18nextProvider } from "react-i18next"
import i18n from "@/lib/i18n"

import type { ReactNode } from "react"

export function I18nProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const onLanguageChanged = (lng: string) => {
      if (typeof document !== "undefined") {
        document.documentElement.lang = lng
      }
    }

    onLanguageChanged(i18n.language)
    i18n.on("languageChanged", onLanguageChanged)

    return () => {
      i18n.off("languageChanged", onLanguageChanged)
    }
  }, [])

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>
}
