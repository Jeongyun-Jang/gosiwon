"use client"

import { useState } from "react"
import { useTranslation } from "react-i18next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { SimpleTooltip } from "@/components/ui/simple-tooltip"

const pricingPlans = [
  // 원룸형 (Shower O)
  {
    nameKey: "pricing.plans.shower_window.name",
    price: "450,000",
    period: "pricing.period_monthly",
    type: "shower",
    featureKeys: [
      "pricing.plans.shower_window.features.private_shower",
      "pricing.plans.shower_window.features.external_window",
      "pricing.plans.shower_window.features.free_wifi",
    ],
  },
  {
    nameKey: "pricing.plans.shower_small_window.name",
    price: "400,000",
    period: "pricing.period_monthly",
    type: "shower",
    featureKeys: [
      "pricing.plans.shower_small_window.features.private_shower",
      "pricing.plans.shower_small_window.features.small_external_window",
      "pricing.plans.shower_small_window.features.value_recommended",
      "pricing.plans.shower_small_window.features.free_wifi",
    ],
  },
  {
    nameKey: "pricing.plans.shower_corridor.name",
    price: "400,000",
    period: "pricing.period_monthly",
    type: "shower",
    featureKeys: [
      "pricing.plans.shower_corridor.features.private_shower",
      "pricing.plans.shower_corridor.features.internal_window",
      "pricing.plans.shower_corridor.features.quiet_environment",
      "pricing.plans.shower_corridor.features.free_wifi",
    ],
  },
  // 미니룸 (Shower X)
  {
    nameKey: "pricing.plans.mini_window.name",
    price: "350,000",
    period: "pricing.period_monthly",
    type: "mini",
    featureKeys: [
      "pricing.plans.mini_window.features.shared_shower",
      "pricing.plans.mini_window.features.external_window",
      "pricing.plans.mini_window.features.good_ventilation",
      "pricing.plans.mini_window.features.free_wifi",
    ],
  },
  {
    nameKey: "pricing.plans.mini_corridor.name",
    price: "300,000",
    period: "pricing.period_monthly",
    type: "mini",
    featureKeys: [
      "pricing.plans.mini_corridor.features.shared_shower",
      "pricing.plans.mini_corridor.features.internal_window",
      "pricing.plans.mini_corridor.features.lowest_price",
      "pricing.plans.mini_corridor.features.free_wifi",
    ],
  },
]


export function PricingSection() {
  const { t } = useTranslation()
  const [activeTab, setActiveTab] = useState<"all" | "shower" | "mini">("all")

  const filteredPlans = activeTab === "all"
    ? pricingPlans
    : pricingPlans.filter(plan => plan.type === activeTab);

  return (
    <section className="py-16 bg-stone-50">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-stone-900 mb-4">{t("pricing.title")}</h2>
          <p className="text-stone-600 mb-8">
            {t("pricing.range")}
          </p>
          <p className="text-stone-600 mb-8">
            {t("pricing.daily_price")}
          </p>

          <div className="inline-flex p-1 bg-stone-200 rounded-lg items-center gap-1">
            <button
              onClick={() => setActiveTab("all")}
              className={cn(
                "px-4 py-2 text-sm font-medium rounded-md transition-colors",
                activeTab === "all"
                  ? "bg-white text-stone-900 shadow-sm"
                  : "text-stone-600 hover:bg-white/50"
              )}
            >
              {t("pricing.all")}
            </button>
            <SimpleTooltip content={t("pricing.tooltip_shower")}>
              <button
                onClick={() => setActiveTab("shower")}
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-md transition-colors",
                  activeTab === "shower"
                    ? "bg-white text-stone-900 shadow-sm"
                    : "text-stone-600 hover:bg-white/50"
                )}
              >
                {t("pricing.shower")}
              </button>
            </SimpleTooltip>

            <SimpleTooltip content={t("pricing.tooltip_mini")}>
              <button
                onClick={() => setActiveTab("mini")}
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-md transition-colors",
                  activeTab === "mini"
                    ? "bg-white text-stone-900 shadow-sm"
                    : "text-stone-600 hover:bg-white/50"
                )}
              >
                {t("pricing.mini")}
              </button>
            </SimpleTooltip>

          </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPlans.map((plan, index) => (
            <Card key={index} className="hover:border-blue-900/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <CardHeader className="text-center pb-4">
                <CardTitle className="text-xl font-semibold text-stone-900">{t(plan.nameKey)}</CardTitle>
                <CardDescription className="text-lg">
                  <span className="text-3xl font-bold text-blue-900">{plan.price}원</span>
                  <span className="text-stone-600 ml-2">/ {t(plan.period)}</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-3 mb-6">
                  {plan.featureKeys.map((featureKey, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-stone-700">
                      <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center mr-3 flex-shrink-0">
                        <span className="text-green-600 text-xs">✓</span>
                      </div>
                      <span className="text-sm">{t(featureKey)}</span>
                    </li>
                  ))}
                </ul>
                {/* <Button 
                  className="w-full bg-blue-900 hover:bg-blue-800 text-white font-medium transition-colors"
                  onClick={() => window.open('https://pf.kakao.com/_xoDLzX', '_blank')}
                >
                  {t("pricing.book")}
                </Button> */}
              </CardContent>
            </Card>
          ))}
        </div>
        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground mb-4">
            {t("pricing.footer_note")}
          </p>
          {/* <Button variant="outline" onClick={() => window.open('https://pf.kakao.com/_xoDLzX', '_blank')}>{t("pricing.detail")}</Button> */}
        </div>
      </div>
    </section>
  )
}
