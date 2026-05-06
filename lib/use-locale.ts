"use client"

import { useParams } from "next/navigation"
import { DEFAULT_LOCALE, isLocale, type Locale } from "@/lib/locale"

export function useLocale(): Locale {
  const params = useParams()
  const raw = params?.locale
  const value = Array.isArray(raw) ? raw[0] : raw
  return value && isLocale(value) ? (value as Locale) : DEFAULT_LOCALE
}

export function useLocalizedHref() {
  const locale = useLocale()
  return (path: string) => {
    if (path.startsWith("http") || path.startsWith("mailto:") || path.startsWith("tel:")) {
      return path
    }
    if (path === "/") return `/${locale}`
    if (path.startsWith("/")) return `/${locale}${path}`
    return path
  }
}
