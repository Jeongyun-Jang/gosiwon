"use client"

import { useTranslation } from "react-i18next"
import { Card, CardContent } from "@/components/ui/card"
import { ContactCards } from "@/components/contact-cards"

export function ContactContent() {
  const { t } = useTranslation()

  return (
    <div className="relative">
      <div className="absolute inset-0 bg-[url('/images/bg/bg-place.png')] bg-cover bg-center bg-no-repeat filter blur-[5px]"></div>
      <div className="relative w-full py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">{t("contact.title")}</h1>
            <p className="text-muted-foreground text-lg">{t("contact.subtitle")}</p>
          </div>

          <ContactCards />

          <Card className="mt-8 bg-slate-50">
            <CardContent className="pt-6">
              <div className="space-y-6 text-sm text-muted-foreground">
                <div>
                  <p className="font-semibold text-foreground text-base mb-2">{t("contact.info.facility.title")}</p>
                  <ul className="leading-relaxed">
                    <li>{t("contact.info.facility.items.0")}</li>
                    <li>{t("contact.info.facility.items.1")}</li>
                    <li>{t("contact.info.facility.items.2")}</li>
                  </ul>
                </div>

                <div>
                  <p className="font-semibold text-foreground text-base mb-2">{t("contact.info.nearby.title")}</p>
                  <p className="leading-relaxed">{t("contact.info.nearby.body")}</p>
                </div>

                <div>
                  <p className="font-semibold text-foreground text-base mb-2">{t("contact.info.service.title")}</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>{t("contact.info.service.items.0")}</li>
                    <li>{t("contact.info.service.items.1")}</li>
                    <li>{t("contact.info.service.items.2")}</li>
                    <li>{t("contact.info.service.items.3")}</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
