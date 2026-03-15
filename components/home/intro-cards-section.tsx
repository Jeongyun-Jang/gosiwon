"use client"

import { useTranslation } from "react-i18next"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Phone, Train, Globe } from "lucide-react"

export function IntroCardsSection() {
  const { t } = useTranslation()

  return (
    <section className="py-16 bg-white">
      <div className="container">
        <h2 className="text-3xl font-bold text-center mb-12">{t("intro_cards.title")}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Phone className="h-5 w-5 mr-2" />
                {t("intro_cards.contact.title")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p>{t("intro_cards.contact.phone")}: 02-584-0260 / 010-3204-4961</p>
                <p>{t("intro_cards.contact.email")}: webmaster@elivingtel.co.kr</p>
                <p>{t("intro_cards.contact.kakao")}: e-livingtel</p>
              </div>
              <div className="flex gap-2 mt-4">
                <Button className="w-full" asChild>
                  <a href="tel:02-584-0260">{t("intro_cards.contact.call")}</a>
                </Button>
                <Button className="w-full" asChild>
                  <a href="https://pf.kakao.com/_xoDLzX" target="_blank" rel="noopener noreferrer">{t("intro_cards.contact.kakao_channel")}</a>
                </Button>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Train className="h-5 w-5 mr-2" />
                {t("intro_cards.access.title")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <li>{t("intro_cards.access.items.0")}</li>
                <li>{t("intro_cards.access.items.1")}</li>
                <li>{t("intro_cards.access.items.2")}</li>
                <li>{t("intro_cards.access.items.3")}</li>
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Globe className="h-5 w-5 mr-2" />
                {t("intro_cards.global.title")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <li>{t("intro_cards.global.items.0")}</li>
                <li>{t("intro_cards.global.items.1")}</li>
                <li>{t("intro_cards.global.items.2")}</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
