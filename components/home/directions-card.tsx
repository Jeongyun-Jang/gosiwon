"use client"

import { useTranslation } from "react-i18next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { KakaoMap } from "@/components/kakao-map"

export function DirectionsCard() {
  const { t } = useTranslation()

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("directions.title")}</CardTitle>
        <CardDescription>{t("directions.address_short")}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="aspect-video rounded-lg overflow-hidden">
          <KakaoMap
            latitude={37.4915}
            longitude={127.0094}
            level={3}
          />
        </div>
        <p className="text-sm text-stone-600 mt-4">
          {t("directions.walking")}
        </p>
      </CardContent>
    </Card>
  )
}
