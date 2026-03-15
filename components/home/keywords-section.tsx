"use client"

import { useTranslation } from "react-i18next"
import { CheckCircle } from "lucide-react"

const keywords = [
  { id: "foreigners", icon: CheckCircle, color: "border-2 border-blue-900 text-blue-900" },
  { id: "noDeposit", icon: CheckCircle, color: "border-2 border-blue-900 text-blue-900" },
  { id: "shortTerm", icon: CheckCircle, color: "border-2 border-blue-900 text-blue-900" },
  { id: "security", icon: CheckCircle, color: "border-2 border-blue-900 text-blue-900" },
]

export function KeywordsSection() {
  const { t } = useTranslation()

  return (
    <section className="py-8">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {keywords.map((keyword) => {
            const Icon = keyword.icon
            return (
              <div
                key={keyword.id}
                className={`${keyword.color}  bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-2 md:p-6 text-center cursor-pointer`}
              >
                <div className="flex gap-1">
                  <div className="flex justify-center mb-3">
                    <Icon className="w-8 h-8" strokeWidth={2} />
                  </div>
                  <h3 className="font-semibold text-lg ">
                    {t(`keywords.${keyword.id}.title`)}
                  </h3>
                </div>
                <p className="text-sm opacity-90">
                  {t(`keywords.${keyword.id}.description`)}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
