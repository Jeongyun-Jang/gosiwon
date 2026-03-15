"use client"
import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { LanguageSwitcher } from "@/components/language-switcher"
import { Home, Info, Building, Bed, Users, MapPin, Phone, Menu, X } from "lucide-react"
import { useTranslation } from "react-i18next"
import i18n from "@/lib/i18n"

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const { t } = useTranslation()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-stone-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex flex-col">
          <span className="text-xl font-bold text-gray-800">
            {i18n.language === 'ko' ? 'E 리빙텔' : 'E livingtel'}
          </span>
          <span className="text-xs text-gray-500">Comfort & Convenient Stay</span>
        </Link>
        <div className="flex items-center space-x-2">
          <div className="md:hidden flex items-center space-x-2">
            <LanguageSwitcher />
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
        <nav className="hidden md:flex items-center space-x-8">
          <Link
            href="/"
            className="text-gray-700 hover:text-blue-900 transition-colors"
          >
            {t('nav.home')}
          </Link>
          <Link
            href="/about"
            className="text-gray-700 hover:text-blue-900 transition-colors"
          >
            {t('nav.about')}
          </Link>
          <Link
            href="/facilities"
            className="text-gray-700 hover:text-blue-900 transition-colors"
          >
            {t('nav.facilities')}
          </Link>
          <Link
            href="/common-facilities"
            className="text-gray-700 hover:text-blue-900 transition-colors"
          >
            {t('nav.common')}
          </Link>
          <Link
            href="/location"
            className="text-gray-700 hover:text-blue-900 transition-colors"
          >
            {t('nav.location')}
          </Link>
          <Link
            href="/contact"
            className="text-gray-700 hover:text-blue-900 transition-colors"
          >
            {t('nav.contact')}
          </Link>
          <div className="flex items-center space-x-2">
            <LanguageSwitcher />
          </div>
        </nav>
        {isOpen && (
          <div className="md:hidden absolute top-16 left-0 w-full bg-white border-b border-stone-200 py-4 shadow-lg">
            <nav className="container flex flex-col space-y-4">
              <Link
                href="/"
                className="flex items-center space-x-2 text-md font-medium text-stone-700 transition-colors hover:text-blue-900"
                onClick={() => setIsOpen(false)}
              >
                <Home className="h-4 w-4" />
                <span>{t('nav.home')}</span>
              </Link>
              <Link
                href="/about"
                className="flex items-center space-x-2 text-md font-medium text-stone-700 transition-colors hover:text-blue-900"
                onClick={() => setIsOpen(false)}
              >
                <Info className="h-4 w-4" />
                <span>{t('nav.about')}</span>
              </Link>
              <Link
                href="/facilities"
                className="flex items-center space-x-2 text-md font-medium text-stone-700 transition-colors hover:text-blue-900"
                onClick={() => setIsOpen(false)}
              >
                <Building className="h-4 w-4" />
                <span>{t('nav.facilities')}</span>
              </Link>
              <Link
                href="/common-facilities"
                className="flex items-center space-x-2 text-md font-medium text-stone-700 transition-colors hover:text-blue-900"
                onClick={() => setIsOpen(false)}
              >
                <Users className="h-4 w-4" />
                <span>{t('nav.common')}</span>
              </Link>
              <Link
                href="/location"
                className="flex items-center space-x-2 text-md font-medium text-stone-700 transition-colors hover:text-blue-900"
                onClick={() => setIsOpen(false)}
              >
                <MapPin className="h-4 w-4" />
                <span>{t('nav.location')}</span>
              </Link>
              <Link
                href="/contact"
                className="flex items-center space-x-2 text-md font-medium text-stone-700 transition-colors hover:text-blue-900"
                onClick={() => setIsOpen(false)}
              >
                <Phone className="h-4 w-4" />
                <span>{t('nav.contact')}</span>
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
