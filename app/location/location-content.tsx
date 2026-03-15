"use client"

import { useTranslation } from "react-i18next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MapPin, Train, Bus, Car, ShoppingBag, UtensilsCrossed } from "lucide-react"
import { KakaoMap } from "@/components/kakao-map"

export function LocationContent() {
  const { t } = useTranslation()

  return (
    <div className="relative">
      <div className="absolute inset-0 bg-[url('/images/bg/bg-item.png')] bg-cover bg-center bg-no-repeat filter blur-[5px]"></div>
      <div className="relative w-full py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">{t("location.title")}</h1>
            <p className="text-muted-foreground text-lg">{t("location.subtitle")}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MapPin className="h-5 w-5 mr-2" />
                  {t("location.location")}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <p className="font-semibold mb-2">{t("location.address_label")}</p>
                    <p className="text-muted-foreground">
                      {t("location.address_lines.0")}
                      <br />
                      {t("location.address_lines.1")}
                    </p>
                  </div>
                  <div className="aspect-video rounded-lg overflow-hidden">
                    <KakaoMap latitude={37.4915} longitude={127.0094} level={3} />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{t("location.transport.title")}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Train className="h-5 w-5 mt-1 text-primary" />
                    <div>
                      <p className="font-semibold">{t("location.transport.subway.title")}</p>
                      <p className="text-sm text-muted-foreground">
                        {t("location.transport.subway.lines.0")}
                        <br />
                        {t("location.transport.subway.lines.1")}
                        <br />
                        {t("location.transport.subway.lines.2")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Bus className="h-5 w-5 mt-1 text-primary" />
                    <div>
                      <p className="font-semibold">{t("location.transport.bus.title")}</p>
                      <p className="text-sm text-muted-foreground">
                        {t("location.transport.bus.lines.0")}
                        <br />
                        {t("location.transport.bus.lines.1")}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Car className="h-5 w-5 mt-1 text-primary" />
                    <div>
                      <p className="font-semibold">{t("location.transport.car.title")}</p>
                      <p className="text-sm text-muted-foreground">{t("location.transport.car.lines.0")}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>{t("location.nearby.title")}</CardTitle>
              <CardDescription>{t("location.nearby.description")}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="flex items-center mb-3">
                    <ShoppingBag className="h-5 w-5 mr-2 text-primary" />
                    <h3 className="font-semibold">{t("location.nearby.shopping.title")}</h3>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>{t("location.nearby.shopping.items.0")}</li>
                    <li>{t("location.nearby.shopping.items.1")}</li>
                  </ul>
                </div>

                <div>
                  <div className="flex items-center mb-3">
                    <UtensilsCrossed className="h-5 w-5 mr-2 text-primary" />
                    <h3 className="font-semibold">{t("location.nearby.food.title")}</h3>
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>{t("location.nearby.food.items.0")}</li>
                    <li>{t("location.nearby.food.items.1")}</li>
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
