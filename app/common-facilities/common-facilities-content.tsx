"use client"

import { useTranslation } from "react-i18next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Wifi, Utensils, Flashlight, ShowerHead as Shower, WashingMachine, AirVent } from "lucide-react"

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
    <div className="relative min-h-screen">
      <div className="absolute inset-0 bg-[url('/images/bg/bg-book.png')] bg-cover bg-center bg-no-repeat filter blur-[5px]"></div>
      <div className="relative w-full py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">{t("common_facilities.title")}</h1>
            <p className="text-muted-foreground text-lg">{t("common_facilities.subtitle")}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities.map((facility, index) => {
              const Icon = facility.icon
              return (
                <Card key={index} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-white/80 backdrop-blur-sm">
                  <CardHeader className="text-center">
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-blue-50 to-blue-100 mb-4">
                      <Icon className="h-10 w-10 text-blue-900" />
                    </div>
                    <CardTitle className="text-xl font-semibold text-stone-900">{facility.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center pt-0">
                    <CardDescription className="text-base text-stone-600 leading-relaxed">
                      {facility.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
