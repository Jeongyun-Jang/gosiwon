"use client"

import { useTranslation } from "react-i18next"
import { GallerySection } from "./components/gallery-section"
import { RoomTypesTabs } from "./components/room-types-tabs"

export function FacilitiesContent() {
  const { t } = useTranslation()

  return (
    <div className="container py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">{t("facilities.title")}</h1>
        <p className="text-muted-foreground text-lg">{t("facilities.subtitle")}</p>
      </div>

      <RoomTypesTabs />

      <GallerySection />
    </div>
  )
}
