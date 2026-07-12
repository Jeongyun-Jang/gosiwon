"use client"
import Link from "next/link"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { LanguageSwitcher } from "@/components/language-switcher"
import { Home, Info, Building, Bed, Users, MapPin, Phone, Menu, X } from "lucide-react"
import { useTranslation } from "react-i18next"
import { useLocale, useLocalizedHref } from "@/lib/use-locale"
import { cn } from "@/lib/utils"

const NAV_ITEMS = [
  { href: "/", icon: Home, key: "home" as const },
  { href: "/about", icon: Info, key: "about" as const },
  { href: "/facilities", icon: Building, key: "facilities" as const },
  { href: "/common-facilities", icon: Users, key: "common" as const },
  { href: "/location", icon: MapPin, key: "location" as const },
  { href: "/contact", icon: Phone, key: "contact" as const },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { t } = useTranslation()
  const locale = useLocale()
  const href = useLocalizedHref()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "border-b border-neutral-200/80 bg-white/85 backdrop-blur-md shadow-soft"
          : "border-b border-transparent bg-white/60 backdrop-blur"
      )}
    >
      <div className="container flex h-16 md:h-20 items-center justify-between">
        <Link href={href("/")} className="flex items-center gap-2.5 group">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-white font-bold text-sm tracking-tight">
            E
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-base md:text-lg font-bold text-neutral-900 tracking-tight">
              {locale === "ko" ? "리빙텔" : "Livingtel"}
            </span>
            <span className="text-[10px] md:text-[11px] text-neutral-500 tracking-wide">
              Comfort & Convenient Stay
            </span>
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={href(item.href)}
              className="relative px-3.5 py-2 text-sm font-medium text-neutral-700"
            >
              {t(`nav.${item.key}`)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden md:block">
            <LanguageSwitcher />
          </div>
          <Link href={href("/contact")} className="hidden md:inline-flex">
            <Button variant="cta" size="sm" className="h-9 px-4">
              {t("nav.contact")}
            </Button>
          </Link>
          <div className="md:hidden flex items-center gap-1">
            <LanguageSwitcher />
            <Button asChild variant="ghost" size="icon" aria-label="Call us">
              <a href="tel:01032044961">
                <Phone className="h-5 w-5" />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden absolute top-16 left-0 w-full bg-white border-b border-neutral-200 py-4 shadow-elevated">
            <nav className="container flex flex-col">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.href}
                    href={href(item.href)}
                    className="flex items-center gap-3 py-3 text-base font-medium text-neutral-800"
                    onClick={() => setIsOpen(false)}
                  >
                    <Icon className="h-4 w-4 text-neutral-400" />
                    <span>{t(`nav.${item.key}`)}</span>
                  </Link>
                )
              })}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
