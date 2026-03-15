"use client"

import { useTranslation } from "react-i18next"
import { Wifi, Car, Utensils, Dumbbell, Tv, Coffee } from "lucide-react"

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
      icon: Car,
      name: t("home_common_facilities.items.laundry.name"),
      description: t("home_common_facilities.items.laundry.description"),
    },
    {
      icon: Coffee,
      name: t("home_common_facilities.items.convenience.name"),
      description: t("home_common_facilities.items.convenience.description"),
    },
    {
      icon: Tv,
      name: t("home_common_facilities.items.full_option.name"),
      description: t("home_common_facilities.items.full_option.description"),
    },
    {
      icon: Dumbbell,
      name: t("home_common_facilities.items.security.name"),
      description: t("home_common_facilities.items.security.description"),
    },
  ]

  return (
    <section className="py-16 bg-white">
      <div className="container">
        <h2 className="text-3xl font-bold text-stone-900 text-center mb-12">{t("home_common_facilities.title")}</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {facilities.map((facility, index) => {
            const Icon = facility.icon
            return (
              <div key={index} className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-blue-900/10 flex items-center justify-center mb-4">
                  <Icon className="h-8 w-8 text-blue-900" />
                </div>
                <h3 className="font-semibold text-stone-900 mb-2">{facility.name}</h3>
                <p className="text-sm text-stone-600">{facility.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
