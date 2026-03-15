"use client"

import { useTranslation } from "react-i18next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function AboutContent() {
  const { t } = useTranslation()

  return (
    <div className="relative">
      <div className="absolute inset-0 bg-[url('/images/bg/bg-plant.png')] bg-cover bg-center bg-no-repeat filter blur-[5px]"></div>
      <div className="relative w-full py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 text-center">{t("about.title")}</h1>

          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>{t("about.environment.title")}</CardTitle>
                <CardDescription>{t("about.environment.description")}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-2">{t("about.environment.public.title")}</h4>
                  <p className="text-muted-foreground">{t("about.environment.public.body")}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">{t("about.environment.life.title")}</h4>
                  <p className="text-muted-foreground">{t("about.environment.life.body")}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{t("about.global.title")}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{t("about.global.body")}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{t("about.security.title")}</CardTitle>
                <CardDescription>{t("about.security.description")}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start">
                    <span className="text-primary mr-2">✓</span>
                    <span>{t("about.security.items.0")}</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">✓</span>
                    <span>{t("about.security.items.1")}</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">✓</span>
                    <span>{t("about.security.items.2")}</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-primary mr-2">✓</span>
                    <span>{t("about.security.items.3")}</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
