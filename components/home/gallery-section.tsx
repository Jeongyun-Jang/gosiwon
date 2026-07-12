"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { useTranslation } from "react-i18next"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useLocalizedHref } from "@/lib/use-locale"

const PREVIEW_COUNT = 3

const galleryImageSources = [
  "/images/common/2.webp",
  "/images/common/3.webp",
  "/images/room/1-1.webp",
  "/images/room/1-2.webp",
  "/images/room/1-3.webp",
  "/images/room/1-4.webp",
  "/images/room/1-5.webp",
  "/images/room/1-7.webp",
  "/images/room/1-8.webp",
  "/images/room/1-9.webp",
]

export function GallerySection() {
  const { t } = useTranslation()
  const href = useLocalizedHref()
  const [selectedIndex, setSelectedIndex] = React.useState<number | null>(null)
  const [isOpen, setIsOpen] = React.useState(false)
  const [currentIndex, setCurrentIndex] = React.useState(0)

  const galleryImages = React.useMemo(() => {
    const meta = t("home_gallery.images", { returnObjects: true }) as Array<{
      title: string
      alt: string
    }>
    return galleryImageSources.map((src, i) => ({
      src,
      alt: meta?.[i]?.alt ?? "",
      title: meta?.[i]?.title ?? "",
    }))
  }, [t])

  const previewIndices = React.useMemo(() => {
    return Array.from({ length: PREVIEW_COUNT }, (_, i) => {
      return (currentIndex + i) % galleryImageSources.length
    })
  }, [currentIndex])

  const previewImages = React.useMemo(() => {
    return previewIndices.map((index) => galleryImages[index])
  }, [previewIndices, galleryImages])

  const openModal = (index: number) => {
    setSelectedIndex(index)
    setIsOpen(true)
  }

  const closeModal = () => {
    setIsOpen(false)
    setSelectedIndex(null)
  }

  const goToPreviousPreview = React.useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? galleryImageSources.length - 1 : prev - 1))
  }, [])

  const goToNextPreview = React.useCallback(() => {
    setCurrentIndex((prev) => (prev === galleryImageSources.length - 1 ? 0 : prev + 1))
  }, [])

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
      <section className="py-16 bg-stone-50">
        <div className="container">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            {/* <h2 className="text-3xl font-bold text-stone-900">시설 미리보기</h2> */}
            <Link href={href("/facilities")}>
              <Button variant="outline" size="lg" className="min-w-[120px]">
                {t("ui.show_more")}
                <ChevronRight className="h-6 w-6" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* 왼쪽: 1장 (2/3 너비) */}
            <div
              className="md:col-span-2 relative aspect-video md:aspect-[4/3] cursor-pointer group overflow-hidden rounded-lg"
              onClick={() => openModal(previewIndices[0])}
            >
              <Image
                src={previewImages[0].src}
                alt={previewImages[0].alt}
                fill
                sizes="(max-width: 768px) 100vw, 66vw"
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-black/40 hover:bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={(e) => {
                  e.stopPropagation()
                  goToPreviousPreview()
                }}
                aria-label={t("ui.prev_image")}
              >
                <ChevronLeft className="h-6 w-6" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-black/40 hover:bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={(e) => {
                  e.stopPropagation()
                  goToNextPreview()
                }}
                aria-label={t("ui.next_image")}
              >
                <ChevronRight className="h-6 w-6" />
              </Button>
            </div>
            {/* 오른쪽: 2장 세로 (1/3 너비) */}
            <div className="md:col-span-1 flex flex-col gap-3">
              <div
                className="relative aspect-video cursor-pointer group overflow-hidden rounded-lg flex-1 min-h-0"
                onClick={() => openModal(previewIndices[1])}
              >
                <Image
                  src={previewImages[1].src}
                  alt={previewImages[1].alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
              </div>
              <div
                className="relative aspect-video cursor-pointer group overflow-hidden rounded-lg flex-1 min-h-0"
                onClick={() => openModal(previewIndices[2])}
              >
                <Image
                  src={previewImages[2].src}
                  alt={previewImages[2].alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-4xl w-[calc(100%-1rem)] sm:w-[calc(100%-2rem)] p-0 gap-0 max-h-[95vh] sm:max-h-[90vh] flex flex-col overflow-hidden">
          {selectedIndex !== null && (
            <>
              <DialogTitle className="sr-only">{galleryImages[selectedIndex].title}</DialogTitle>
              <DialogDescription className="sr-only">
                {galleryImages[selectedIndex].alt}
              </DialogDescription>
              <div className="relative flex-1 min-h-0 bg-stone-200">
                <Image
                  src={galleryImages[selectedIndex].src}
                  alt={galleryImages[selectedIndex].alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 80vw"
                  className="object-contain"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute left-1 sm:left-2 top-1/2 -translate-y-1/2 z-10 h-9 w-9 sm:h-10 sm:w-10 bg-black/50 hover:bg-black/70 text-white"
                  onClick={goToPrevious}
                  aria-label={t("ui.prev_image")}
                >
                  <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-1 sm:right-2 top-1/2 -translate-y-1/2 z-10 h-9 w-9 sm:h-10 sm:w-10 bg-black/50 hover:bg-black/70 text-white"
                  onClick={goToNext}
                  aria-label={t("ui.next_image")}
                >
                  <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
                </Button>
              </div>
              {/* 전체 이미지 썸네일 스트립 - 클릭시 해당 이미지로 이동 */}
              <div className="shrink-0 p-2 sm:p-3 border-t border-stone-200 bg-stone-50">
                <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
                  {galleryImages.map((image, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setSelectedIndex(index)}
                      className={cn(
                        "relative shrink-0 w-12 h-12 sm:w-16 sm:h-16 rounded-md overflow-hidden border-2 transition-colors",
                        selectedIndex === index
                          ? "border-blue-900 ring-2 ring-blue-900/30"
                          : "border-transparent hover:border-stone-300"
                      )}
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        className="object-cover"
                        sizes="64px"
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div className="shrink-0 px-4 py-2 sm:py-3 text-xs sm:text-sm text-stone-600 text-center">
                {selectedIndex + 1} / {galleryImages.length}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
