"use client"

import { useTranslation } from "react-i18next"
import { ContactCards } from "@/components/contact-cards"
import { MessageCircle, Building2, MapPin, ListChecks, Check } from "lucide-react"
import { Reveal } from "@/components/reveal"

export function ContactContent() {
  const { t } = useTranslation()

  return (
    <div>
      {/* Hero */}
      <section className="bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-accent/15 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="container relative py-20 md:py-28">
          <div className="max-w-3xl fade-in-up">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-medium tracking-wide mb-6">
              <MessageCircle className="h-3.5 w-3.5 text-accent-bright" />
              Contact
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-5 text-balance">
              {t("contact.title")}
            </h1>
            <p className="text-base md:text-lg text-white/70 leading-relaxed max-w-2xl">
              {t("contact.subtitle")}
            </p>
          </div>
        </div>
      </section>

      {/* Contact channels */}
      <section className="section bg-white">
        <div className="container">
          <Reveal variant="up" className="max-w-5xl mx-auto">
            <ContactCards />
          </Reveal>
        </div>
      </section>

      {/* Info */}
      <section className="section-tight surface">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
              <Reveal variant="up" delay={0} className="rounded-3xl bg-white p-7 md:p-8 border border-neutral-200/80 shadow-soft hover-lift">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent mb-5">
                  <Building2 className="h-5 w-5" />
                </span>
                <h3 className="font-bold text-neutral-900 text-lg mb-4">
                  {t("contact.info.facility.title")}
                </h3>
                <ul className="space-y-2.5 text-sm text-neutral-600 leading-relaxed">
                  <li>{t("contact.info.facility.items.0")}</li>
                  <li>{t("contact.info.facility.items.1")}</li>
                  <li>{t("contact.info.facility.items.2")}</li>
                </ul>
              </Reveal>

              <Reveal variant="up" delay={100} className="rounded-3xl bg-white p-7 md:p-8 border border-neutral-200/80 shadow-soft hover-lift">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent mb-5">
                  <MapPin className="h-5 w-5" />
                </span>
                <h3 className="font-bold text-neutral-900 text-lg mb-4">
                  {t("contact.info.nearby.title")}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {t("contact.info.nearby.body")}
                </p>
              </Reveal>

              <Reveal variant="up" delay={200} className="rounded-3xl bg-white p-7 md:p-8 border border-neutral-200/80 shadow-soft hover-lift">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent mb-5">
                  <ListChecks className="h-5 w-5" />
                </span>
                <h3 className="font-bold text-neutral-900 text-lg mb-4">
                  {t("contact.info.service.title")}
                </h3>
                <ul className="space-y-2.5 text-sm text-neutral-600">
                  {[0, 1, 2, 3].map((i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                      <span>{t(`contact.info.service.items.${i}`)}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
