"use client"

import { useTranslation } from "react-i18next"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { KakaoMap } from "@/components/kakao-map"
import { MapPin, Train, Bus } from "lucide-react"
import { ContactCard } from "./contact-card"

export function DirectionsSection() {
  const { t } = useTranslation()

  return (
    <section className="py-16 bg-white">
      <div className="container">
        <h2 className="text-3xl font-bold text-center mb-12">{t("directions.title")}</h2>
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MapPin className="h-5 w-5 mr-2" />
                  {t("directions.location")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4">{t("directions.address")}</p>
                <div className="aspect-video rounded-lg overflow-hidden">
                  <KakaoMap
                    latitude={37.4915}
                    longitude={127.0094}
                    level={3}
                  />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>{t("directions.transport")}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Train className="h-5 w-5 mt-1 text-primary" />
                    <div>
                      <p className="font-semibold">{t("directions.subway.title")}</p>
                      <p className="text-sm">{t("directions.subway.items.0")}</p>
                      <p className="text-sm">{t("directions.subway.items.1")}</p>

                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Bus className="h-5 w-5 mt-1 text-primary" />
                    <div>
                      <p className="font-semibold">{t("directions.bus.title")}</p>
                      <p className="text-sm">{t("directions.bus.items.0")}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            {/* <ContactCard /> */}
          </div>
        </div>
      </div>
    </section>
  )
}
