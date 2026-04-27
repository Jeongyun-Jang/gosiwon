"use client"

import { useTranslation } from "react-i18next"
import {
  Wifi,
  Utensils,
  ShowerHead as Shower,
  WashingMachine,
  AirVent,
  Flashlight,
} from "lucide-react"
import { Reveal } from "@/components/reveal"

export function CommonFacilitiesSection() {
  const { t } = useTranslation()

  const facilities = [
    {
      icon: Wifi,
      name: t("home_common_facilities.items.wifi.name"),
      description: t("home_common_facilities.items.wifi.description"),
    },
    {
      icon: Utensils,
      name: t("home_common_facilities.items.kitchen.name"),
      description: t("home_common_facilities.items.kitchen.description"),
    },
    {
      icon: Shower,
      name: t("home_common_facilities.items.shower.name"),
      description: t("home_common_facilities.items.shower.description"),
    },
    {
      icon: WashingMachine,
      name: t("home_common_facilities.items.laundry.name"),
      description: t("home_common_facilities.items.laundry.description"),
    },
    {
      icon: AirVent,
      name: t("home_common_facilities.items.hvac.name"),
      description: t("home_common_facilities.items.hvac.description"),
    },
    {
      icon: Flashlight,
      name: t("home_common_facilities.items.fire.name"),
      description: t("home_common_facilities.items.fire.description"),
    },
  ]

  return (
    <section className="section surface">
      <div className="container">
        <Reveal variant="up" className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12 md:mb-16">
          <div className="max-w-xl">
            <span className="eyebrow mb-4">Amenities</span>
            <h2 className="section-title mt-4 mb-4 text-balance">
              {t("home_common_facilities.title")}
            </h2>
            <p className="section-subtitle">
              {t("home_extras.common_facilities_subtitle")}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
          {facilities.map((facility, index) => {
            const Icon = facility.icon
            return (
              <Reveal
                key={index}
                variant="up"
                delay={60 * index}
                className="group relative rounded-2xl bg-white border border-neutral-200/60 p-5 md:p-6 shadow-soft hover-lift"
              >
                <div className="w-11 h-11 md:w-12 md:h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-105">
                  <Icon className="h-5 w-5 md:h-6 md:w-6" strokeWidth={1.75} />
                </div>
                <h3 className="font-bold text-sm md:text-base text-neutral-900 mb-1.5 leading-tight">
                  {facility.name}
                </h3>
                <p className="text-xs md:text-sm text-neutral-500 leading-snug">
                  {facility.description}
                </p>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
