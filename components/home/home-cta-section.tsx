"use client"

import { useTranslation } from "react-i18next"
import { Phone, MessageCircle, BadgeCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/reveal"

export function HomeCtaSection() {
  const { t } = useTranslation()

  return (
    <section className="section-tight bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      <div className="container relative">
        <Reveal variant="up" className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight leading-tight mb-4 text-balance">
            {t("home_cta.title")}
          </h2>
          <p className="text-base md:text-lg text-white/70 leading-relaxed mb-8">
            {t("home_cta.subtitle")}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
            <a href="tel:01032044961">
              <Button
                size="lg"
                className="w-full sm:w-auto bg-white text-neutral-900 hover:bg-white shadow-elevated"
              >
                <Phone className="h-4 w-4" />
                {t("home_cta.call")}
              </Button>
            </a>
            <a
              href="https://wa.me/821032044961"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto bg-white/10 border-white/30 text-white hover:bg-white hover:text-neutral-900 backdrop-blur-md"
              >
                <MessageCircle className="h-4 w-4" />
                {t("home_cta.whatsapp")}
              </Button>
            </a>
          </div>
          <p className="text-sm font-semibold text-white/80 mb-2">
            {t("home_cta.kakao")}
          </p>
          <p className="inline-flex items-center gap-1.5 text-xs text-white/55">
            <BadgeCheck className="h-3.5 w-3.5" />
            {t("home_cta.note")}
          </p>
        </Reveal>
      </div>
    </section>
  )
}
