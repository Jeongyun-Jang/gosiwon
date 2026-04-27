"use client"

import { useTranslation } from "react-i18next"
import { Globe2, Wallet, CalendarClock, ShieldCheck } from "lucide-react"

const keywords = [
  { id: "foreigners", icon: Globe2 },
  { id: "noDeposit", icon: Wallet },
  { id: "shortTerm", icon: CalendarClock },
  { id: "security", icon: ShieldCheck },
] as const

export function KeywordsSection() {
  const { t } = useTranslation()

  return (
    <section className="relative -mt-12 md:-mt-16 z-20">
      <div className="container">
        <div className="bg-white rounded-3xl shadow-elevated border border-neutral-200/60 p-4 md:p-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-neutral-100">
            {keywords.map((keyword) => {
              const Icon = keyword.icon
              return (
                <div
                  key={keyword.id}
                  className="flex flex-col items-center text-center gap-4 p-4 md:p-5 lg:px-6"
                >
                  <div className="flex-shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-accent/10 flex items-center justify-center">
                    <Icon
                      className="w-5 h-5 md:w-6 md:h-6 text-accent"
                      strokeWidth={1.75}
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-sm md:text-base text-neutral-900 leading-tight mb-1">
                      {t(`keywords.${keyword.id}.title`)}
                    </h3>
                    <p className="text-xs md:text-sm text-neutral-500 leading-snug">
                      {t(`keywords.${keyword.id}.description`)}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
