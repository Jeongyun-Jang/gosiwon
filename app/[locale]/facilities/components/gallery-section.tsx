"use client"

import * as React from "react"
import Image from "next/image"
import { useTranslation } from "react-i18next"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight, Camera } from "lucide-react"

const INITIAL_VISIBLE_COUNT = 9

const galleryImageSources = [
  { src: "/images/room/1-1.webp", index: 1 },
  { src: "/images/room/1-2.webp", index: 2 },
  { src: "/images/room/1-3.webp", index: 3 },
  { src: "/images/room/1-5.webp", index: 5 },
  { src: "/images/room/1-7.webp", index: 7 },
  { src: "/images/room/1-8.webp", index: 8 },
  { src: "/images/room/1-9.webp", index: 9 },
  { src: "/images/room/1-4.webp", index: 4 },
]

export function GallerySection() {
  const { t } = useTranslation()
  const [selectedIndex, setSelectedIndex] = React.useState<number | null>(null)
  const [isOpen, setIsOpen] = React.useState(false)
  const [showAll, setShowAll] = React.useState(false)

  const galleryImages = React.useMemo(
    () =>
      galleryImageSources.map((image) => ({
        src: image.src,
        alt: t("ui.room_image_alt", { index: image.index }),
      })),
    [t]
  )

  const visibleImages = showAll ? galleryImages : galleryImages.slice(0, INITIAL_VISIBLE_COUNT)
  const hasMore = galleryImages.length > INITIAL_VISIBLE_COUNT

  const openModal = (index: number) => {
    setSelectedIndex(index)
    setIsOpen(true)
  }

  const closeModal = () => {
    setIsOpen(false)
    setSelectedIndex(null)
  }

  const goToPrevious = React.useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null
      return prev === 0 ? galleryImageSources.length - 1 : prev - 1
    })
  }, [])

  const goToNext = React.useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null
      return prev === galleryImageSources.length - 1 ? 0 : prev + 1
    })
  }, [])

  React.useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") goToPrevious()
      if (e.key === "ArrowRight") goToNext()
      if (e.key === "Escape") closeModal()
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, goToPrevious, goToNext])

  return (
    <>
      <section className="section surface">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-10 md:mb-14">
            <span className="eyebrow mb-4">Gallery</span>
            <h2 className="section-title mt-4 mb-3 text-balance">{t("page_facilities_gallery.title")}</h2>
            <p className="section-subtitle mx-auto">
              {t("page_facilities_gallery.subtitle")}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {visibleImages.map((image, index) => (
              <button
                key={index}
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-neutral-100 cursor-pointer"
                onClick={() => openModal(index)}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                  <Camera className="h-4 w-4 text-accent" />
                </div>
              </button>
            ))}
          </div>

          {hasMore && !showAll && (
            <div className="mt-10 md:mt-12 text-center">
              <Button onClick={() => setShowAll(true)} variant="outline" size="lg">
                {t("ui.show_more")}
              </Button>
            </div>
          )}
        </div>
      </section>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-5xl w-full p-0 bg-accent/10 border-none">
          {selectedIndex !== null && (
            <div className="relative">
              <div className="relative aspect-video bg-black">
                <Image
                  src={galleryImages[selectedIndex].src}
                  alt={galleryImages[selectedIndex].alt}
                  fill
                  className="object-contain"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-10 bg-white/10 hover:bg-white/20 text-white backdrop-blur"
                  onClick={goToPrevious}
                  aria-label={t("ui.prev_image")}
                >
                  <ChevronLeft className="h-6 w-6" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-10 bg-white/10 hover:bg-white/20 text-white backdrop-blur"
                  onClick={goToNext}
                  aria-label={t("ui.next_image")}
                >
                  <ChevronRight className="h-6 w-6" />
                </Button>
              </div>
              <div className="p-5 md:p-6 text-white">
                <div className="mt-3 text-xs text-white/40 tracking-wide">
                  {selectedIndex + 1} / {galleryImages.length}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
