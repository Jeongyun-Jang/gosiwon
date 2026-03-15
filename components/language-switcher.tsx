"use client"

import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import { Globe } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation()

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost">
          <Globe className="h-5 w-5" />
          <span className="sr-only">Change language</span>
          <span className="text-sm font-medium text-gray-600">
            {i18n.language === 'ko' ? 'KO' : i18n.language === 'en' ? 'EN' : i18n.language === 'JA' ? '日本語' : i18n.language === 'zh' ? 'ZH' : i18n.language.toUpperCase()}
          </span>          
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => changeLanguage("ko")}>
          {t('languages.ko')}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => changeLanguage("en")}>
          {t('languages.en')}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => changeLanguage("ja")}>
          {t('languages.ja')}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => changeLanguage("zh")}>
          {t('languages.zh')}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
