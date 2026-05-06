"use client"

import { useTranslation } from "react-i18next"
import { usePathname, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Globe } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { LOCALES, type Locale } from "@/lib/locale"
import { useLocale } from "@/lib/use-locale"

const LABEL: Record<Locale, string> = {
  ko: "KO",
  en: "EN",
  ja: "JA",
  zh: "ZH",
}

export function LanguageSwitcher() {
  const { t } = useTranslation()
  const router = useRouter()
  const pathname = usePathname() ?? "/"
  const current = useLocale()

  const switchLanguage = (next: Locale) => {
    if (next === current) return
    const segments = pathname.split("/")
    if (segments.length > 1 && (LOCALES as readonly string[]).includes(segments[1])) {
      segments[1] = next
    } else {
      segments.splice(1, 0, next)
    }
    const target = segments.join("/") || `/${next}`
    document.cookie = `NEXT_LOCALE=${next}; path=/; max-age=31536000; samesite=lax`
    router.push(target)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="h-9 px-3 gap-1.5">
          <Globe className="h-4 w-4 text-neutral-500" />
          <span className="sr-only">Change language</span>
          <span className="text-xs font-semibold text-neutral-700 tracking-wide">
            {LABEL[current]}
          </span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {LOCALES.map((lng) => (
          <DropdownMenuItem key={lng} onClick={() => switchLanguage(lng)}>
            {t(`languages.${lng}`)}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
