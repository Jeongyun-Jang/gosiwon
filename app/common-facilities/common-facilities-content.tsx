"use client"

import { useTranslation } from "react-i18next"
import {
  Wifi,
  Utensils,
  Flashlight,
  ShowerHead as Shower,
  WashingMachine,
  AirVent,
  Sparkles,
} from "lucide-react"
import { Reveal } from "@/components/reveal"

export function CommonFacilitiesContent() {
  const { t } = useTranslation()

  const facilities = [
    {
      icon: Wifi,
      name: t("common_facilities.items.wifi.name"),
      description: t("common_facilities.items.wifi.description"),
    },
    {
      icon: Utensils,
      name: t("common_facilities.items.kitchen.name"),
      description: t("common_facilities.items.kitchen.description"),
    },
    {
      icon: Shower,
      name: t("common_facilities.items.shower.name"),
      description: t("common_facilities.items.shower.description"),
    },
    {
      icon: WashingMachine,
      name: t("common_facilities.items.laundry.name"),
      description: t("common_facilities.items.laundry.description"),
    },
    {
      icon: AirVent,
      name: t("common_facilities.items.hvac.name"),
      description: t("common_facilities.items.hvac.description"),
    },
    {
      icon: Flashlight,
      name: t("common_facilities.items.fire.name"),
      description: t("common_facilities.items.fire.description"),
    },
  ]

  return (
    <div>
      {/* Hero */}
      <section className="bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-accent/15 rounded-full blur-3xl" />
        <div className="container relative py-20 md:py-28">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-medium tracking-wide mb-6">
              <Sparkles className="h-3.5 w-3.5 text-accent-bright" />
              Common Facilities
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-5 text-balance">
              {t("common_facilities.title")}
            </h1>
            <p className="text-base md:text-lg text-white/70 leading-relaxed max-w-2xl">
              {t("common_facilities.subtitle")}
            </p>
          </div>
        </div>
      </section>

      {/* Facilities grid */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
              {facilities.map((facility, index) => {
                const Icon = facility.icon
                return (
                  <div
                    key={index}
                    className="relative rounded-3xl bg-white border border-neutral-200/80 p-7 md:p-8 overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-2xl translate-x-1/2 -translate-y-1/2" />
                    <div className="relative">
                      <div className="w-14 h-14 rounded-2xl bg-accent/10 text-accent flex items-center justify-center mb-6">
                        <Icon className="h-6 w-6" strokeWidth={1.75} />
                      </div>
                      <h3 className="text-lg md:text-xl font-bold text-neutral-900 mb-2 leading-tight">
                        {facility.name}
                      </h3>
                      <p className="text-sm text-neutral-600 leading-relaxed">
                        {facility.description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
