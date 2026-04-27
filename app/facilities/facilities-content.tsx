"use client"

import { useTranslation } from "react-i18next"
import { GallerySection } from "./components/gallery-section"
import { RoomTypesTabs } from "./components/room-types-tabs"
import { BedDouble } from "lucide-react"

export function FacilitiesContent() {
  const { t } = useTranslation()

  return (
    <div>
      {/* Hero */}
      <section className="bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-accent/15 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="container relative py-20 md:py-28">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-medium tracking-wide mb-6">
              <BedDouble className="h-3.5 w-3.5 text-accent-bright" />
              Facilities
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-5 text-balance">
              {t("facilities.title")}
            </h1>
            <p className="text-base md:text-lg text-white/70 leading-relaxed max-w-2xl">
              {t("facilities.subtitle")}
            </p>
          </div>
        </div>
      </section>

      <div className="container">
        <RoomTypesTabs />
      </div>

      <GallerySection />
    </div>
  )
}
