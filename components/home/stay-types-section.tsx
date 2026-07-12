"use client"

import { useTranslation } from "react-i18next"
import { HeartPulse, Landmark, BriefcaseBusiness, CalendarRange } from "lucide-react"
import { Reveal } from "@/components/reveal"

// "medical" is intentionally last — kept on the page for SEO but not
// featured prominently.
const stayTypes = [
  { id: "tourism", icon: Landmark },
  { id: "business", icon: BriefcaseBusiness },
  { id: "longstay", icon: CalendarRange },
  { id: "medical", icon: HeartPulse },
] as const

export function StayTypesSection() {
  const { t } = useTranslation()

  return (
    <section className="section bg-white" aria-labelledby="stay-types-heading">
      <div className="container">
        <Reveal variant="up" className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <span className="eyebrow mb-4">Who stays here</span>
          <h2 id="stay-types-heading" className="section-title mt-4 mb-4 text-balance">
            {t("stay_types.title")}
          </h2>
          <p className="section-subtitle mx-auto">{t("stay_types.subtitle")}</p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {stayTypes.map((type, idx) => {
            const Icon = type.icon
            return (
              <Reveal
                key={type.id}
                variant="up"
                delay={80 * idx}
                className="rounded-3xl border border-neutral-200/80 bg-white p-7 md:p-8 shadow-soft hover-lift"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-accent mb-5">
                  <Icon className="h-6 w-6" strokeWidth={1.75} />
                </span>
                <h3 className="text-lg md:text-xl font-bold text-neutral-900 mb-2.5 leading-tight">
                  {t(`stay_types.items.${type.id}.title`)}
                </h3>
                <p className="text-sm md:text-base text-neutral-600 leading-relaxed">
                  {t(`stay_types.items.${type.id}.description`)}
                </p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
