"use client"

import { useTranslation } from "react-i18next"
import { KakaoMap } from "@/components/kakao-map"
import { MapPin, Train, Navigation, Clock } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/reveal"
import { useLocalizedHref } from "@/lib/use-locale"

export function DirectionsSection() {
  const { t } = useTranslation()
  const href = useLocalizedHref()

  return (
    <section className="section bg-white">
      <div className="container">
        <Reveal variant="up" className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <span className="eyebrow mb-4">Location</span>
          <h2 className="section-title mt-4 mb-4 text-balance">{t("directions.title")}</h2>
          <p className="section-subtitle mx-auto">{t("directions.address")}</p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 md:gap-6">
          {/* Map */}
          <Reveal variant="left" className="lg:col-span-3 rounded-3xl overflow-hidden border border-neutral-200/80 shadow-soft bg-white">
            <div className="aspect-[4/3] lg:aspect-auto lg:h-full min-h-[320px]">
              <KakaoMap latitude={37.4915} longitude={127.0094} level={3} />
            </div>
          </Reveal>

          {/* Transport details */}
          <Reveal variant="right" delay={120} className="lg:col-span-2 flex flex-col gap-5 md:gap-6">
            <div className="rounded-3xl border border-neutral-200/80 bg-white p-7 md:p-8 shadow-soft">
              <div className="flex items-center gap-3 mb-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <MapPin className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-bold text-neutral-900">{t("directions.location")}</h3>
              </div>
              <p className="text-sm text-neutral-600 leading-relaxed">
                {t("directions.address")}
              </p>
            </div>

            <div className="rounded-3xl border border-neutral-200/80 bg-white p-7 md:p-8 shadow-soft">
              <h3 className="text-lg font-bold text-neutral-900 mb-5">
                {t("directions.transport")}
              </h3>
              <div className="space-y-5">
                <div className="flex gap-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent shrink-0">
                    <Train className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-sm text-neutral-900 mb-1.5">
                      {t("directions.subway.title")}
                    </p>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {t("directions.subway.items.0")}
                    </p>
                    <p className="text-sm text-neutral-600 leading-relaxed">
                      {t("directions.subway.items.1")}
                    </p>
                  </div>
                </div>
              </div>
              <Link href={href("/location")} className="inline-block mt-6">
                <Button variant="outline" size="sm" className="group">
                  <Navigation className="h-3.5 w-3.5" />
                  {t("home_extras.directions_detail_button")}
                </Button>
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Travel times */}
        <Reveal variant="up" delay={160} className="mt-5 md:mt-6 rounded-3xl border border-neutral-200/80 bg-white p-7 md:p-8 shadow-soft">
          <div className="flex items-center gap-3 mb-2">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <Clock className="h-5 w-5" />
            </span>
            <h3 className="text-lg font-bold text-neutral-900">
              {t("directions.travel_times.title")}
            </h3>
          </div>
          <p className="text-xs text-neutral-400 mb-5">{t("directions.travel_times.note")}</p>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
            {(t("directions.travel_times.items", { returnObjects: true }) as Array<{
              place: string
              time: string
            }>).map((item) => (
              <li
                key={item.place}
                className="rounded-2xl bg-neutral-50 border border-neutral-100 px-4 py-3.5 text-center"
              >
                <span className="block text-sm font-semibold text-neutral-900 leading-tight mb-1">
                  {item.place}
                </span>
                <span className="block text-sm font-bold text-accent tabular-nums">
                  {item.time}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
