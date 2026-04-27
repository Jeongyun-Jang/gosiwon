"use client"

import { useTranslation } from "react-i18next"
import {
  MapPin,
  Train,
  Car,
  ShoppingBag,
  UtensilsCrossed,
  Navigation,
  Sparkles,
} from "lucide-react"
import { KakaoMap } from "@/components/kakao-map"
import { Reveal } from "@/components/reveal"

export function LocationContent() {
  const { t } = useTranslation()

  return (
    <div>
      {/* Hero */}
      <section className="bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-accent/15 rounded-full blur-3xl" />
        <div className="container relative py-20 md:py-28">
          <div className="max-w-3xl fade-in-up">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-medium tracking-wide mb-6">
              <Navigation className="h-3.5 w-3.5 text-accent-bright" />
              Location
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-5 text-balance">
              {t("location.title")}
            </h1>
            <p className="text-base md:text-lg text-white/70 leading-relaxed max-w-2xl">
              {t("location.subtitle")}
            </p>
          </div>
        </div>
      </section>

      {/* Map + Address + Transport */}
      <section className="section bg-white">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 md:gap-6 mb-6 md:mb-8">
              {/* Map */}
              <Reveal variant="left" className="lg:col-span-3 rounded-3xl overflow-hidden border border-neutral-200/80 shadow-soft bg-white">
                <div className="aspect-[4/3] lg:aspect-auto lg:h-full min-h-[380px]">
                  <KakaoMap latitude={37.4915} longitude={127.0094} level={3} />
                </div>
              </Reveal>

              {/* Address */}
              <Reveal variant="right" delay={120} className="lg:col-span-2 rounded-3xl border border-neutral-200/80 bg-white p-7 md:p-8 shadow-soft flex flex-col">
                <div className="flex items-center gap-3 mb-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <h2 className="text-lg font-bold text-neutral-900">
                    {t("location.location")}
                  </h2>
                </div>
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400">
                    {t("location.address_label")}
                  </p>
                  <p className="text-base text-neutral-900 font-semibold leading-relaxed">
                    {t("location.address")}
                  </p>
                </div>
              </Reveal>
            </div>

            {/* Transport */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
              <Reveal variant="up" delay={0} className="rounded-3xl border border-neutral-200/80 bg-white p-7 shadow-soft hover-lift">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent mb-5">
                  <Train className="h-5 w-5" />
                </span>
                <h3 className="font-bold text-neutral-900 mb-3">
                  {t("location.transport.subway.title")}
                </h3>
                <ul className="space-y-2 text-sm text-neutral-600 leading-relaxed">
                  <li>• {t("location.transport.subway.lines.0")}</li>
                  <li>• {t("location.transport.subway.lines.1")}</li>
                  <li>• {t("location.transport.subway.lines.2")}</li>
                </ul>
              </Reveal>
              <Reveal variant="up" delay={120} className="rounded-3xl border border-neutral-200/80 bg-white p-7 shadow-soft hover-lift">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent mb-5">
                  <Car className="h-5 w-5" />
                </span>
                <h3 className="font-bold text-neutral-900 mb-3">
                  {t("location.transport.car.title")}
                </h3>
                <ul className="space-y-2 text-sm text-neutral-600 leading-relaxed">
                  <li>• {t("location.transport.car.lines.0")}</li>
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Nearby */}
      <section className="section surface">
        <div className="container">
          <div className="max-w-6xl mx-auto">
            <Reveal variant="up" className="text-center max-w-2xl mx-auto mb-12 md:mb-14">
              <span className="eyebrow mb-4">Nearby</span>
              <h2 className="section-title mt-4 mb-3 text-balance">
                {t("location.nearby.title")}
              </h2>
              <p className="section-subtitle mx-auto">{t("location.nearby.description")}</p>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
              <Reveal variant="up" delay={0} className="rounded-3xl bg-white p-7 md:p-8 border border-neutral-200/80 shadow-soft hover-lift">
                <div className="flex items-center gap-3 mb-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                    <ShoppingBag className="h-5 w-5" />
                  </span>
                  <h3 className="font-bold text-lg text-neutral-900">
                    {t("location.nearby.shopping.title")}
                  </h3>
                </div>
                <ul className="space-y-2 text-sm text-neutral-600 leading-relaxed">
                  <li>• {t("location.nearby.shopping.items.0")}</li>
                  <li>• {t("location.nearby.shopping.items.1")}</li>
                </ul>
              </Reveal>
              <Reveal variant="up" delay={120} className="rounded-3xl bg-white p-7 md:p-8 border border-neutral-200/80 shadow-soft hover-lift">
                <div className="flex items-center gap-3 mb-5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                    <UtensilsCrossed className="h-5 w-5" />
                  </span>
                  <h3 className="font-bold text-lg text-neutral-900">
                    {t("location.nearby.food.title")}
                  </h3>
                </div>
                <ul className="space-y-2 text-sm text-neutral-600 leading-relaxed">
                  <li>• {t("location.nearby.food.items.0")}</li>
                  <li>• {t("location.nearby.food.items.1")}</li>
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
