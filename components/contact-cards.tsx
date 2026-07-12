"use client"

import { useTranslation } from "react-i18next"
import Image from "next/image"
import { Phone, MessageCircle } from "lucide-react"

export function ContactCards() {
  const { t } = useTranslation()

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
      {/* Phone */}
      <div className="rounded-3xl bg-accent/10 text-accent p-7 md:p-9 relative overflow-hidden flex flex-col">
        <div className="absolute -top-16 -right-16 w-48 h-48 bg-accent/30 rounded-full blur-3xl" />
        <div className="relative flex gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy backdrop-blur mb-6">
            <Phone className="h-5 w-5 text-accent-bright" />
          </span>
          <div>
            <h3 className="text-xl font-bold mb-1.5">{t("contact_cards.support.title")}</h3>
            <p className="text-md text-navy mb-2">{t("contact_cards.support.description")}</p>
          </div>
        </div>
        <div className="relative">
          <a
            href="tel:01032044961"
            className="block text-2xl md:text-4xl font-bold text-navy tracking-tight mb-3"
          >
            010-3204-4961
          </a>
          <p className="text-xs text-navy mb-5">{t("contact_cards.support.email")}</p>
          <a
            href="tel:01032044961"
            className="group flex w-full items-center justify-center gap-2.5 rounded-full bg-accent/90 text-white px-6 h-14 text-base font-bold shadow-card hover:shadow-elevated active:scale-[0.98] transition-all duration-200"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full transition-colors">
              <Phone className="h-4 w-4" />
            </span>
            {t("contact_cards.support.button")}
          </a>
        </div>
      </div>

      {/* Messengers */}
      <div className="rounded-3xl bg-white border border-neutral-200/80 p-7 md:p-9 shadow-soft flex flex-col gap-5">
        <div>
          <h3 className="text-xl font-bold text-neutral-900 mb-1.5">
            {t("contact_cards.kakao.title")}
          </h3>
          <p className="text-2xl md:text-3xl font-bold text-neutral-900 tracking-tight">
            {t("contact_cards.kakao.id")}
          </p>
        </div>
        <div className="border-t border-neutral-200/80 pt-5 flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-neutral-500">WeChat ID</span>
            <span className="text-base md:text-lg font-bold text-neutral-900 tracking-tight">
              lovebicycles
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-neutral-500">LINE ID</span>
            <span className="text-base md:text-lg font-bold text-neutral-900 tracking-tight">
              lovebicycles
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-neutral-500">WhatsApp</span>
            <a
              href="https://wa.me/821032044961"
              target="_blank"
              rel="noopener noreferrer"
              className="text-base md:text-lg font-bold text-neutral-900 tracking-tight hover:text-accent transition-colors"
            >
              +82 10-3204-4961
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
