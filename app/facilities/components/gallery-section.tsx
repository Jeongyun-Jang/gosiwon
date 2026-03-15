"use client"

import * as React from "react"
import Image from "next/image"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

const INITIAL_VISIBLE_COUNT = 9

const galleryImages = [
  { src: "/images/room/1-1.jpeg", alt: "객실 이미지 1", title: "객실 1" },
  { src: "/images/room/1-2.jpeg", alt: "객실 이미지 2", title: "객실 2" },
  { src: "/images/room/1-3.jpeg", alt: "객실 이미지 3", title: "객실 3" },
  //{ src: "/images/room/1-4.jpeg", alt: "객실 이미지 4", title: "객실 4" },
  { src: "/images/room/1-5.jpeg", alt: "객실 이미지 5", title: "객실 5" },
  //{ src: "/images/room/1-6.jpeg", alt: "객실 이미지 6", title: "객실 6" },
  { src: "/images/room/1-7.jpeg", alt: "객실 이미지 7", title: "객실 7" },
  { src: "/images/room/1-8.jpeg", alt: "객실 이미지 8", title: "객실 8" },
]

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = React.useState<number | null>(null)
  const [isOpen, setIsOpen] = React.useState(false)
  const [showAll, setShowAll] = React.useState(false)

  const visibleImages = showAll
    ? galleryImages
    : galleryImages.slice(0, INITIAL_VISIBLE_COUNT)
  const hasMore = galleryImages.length > INITIAL_VISIBLE_COUNT
  const remainingCount = galleryImages.length - INITIAL_VISIBLE_COUNT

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
      return prev === 0 ? galleryImages.length - 1 : prev - 1
    })
  }, [])

  const goToNext = React.useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null) return null
      return prev === galleryImages.length - 1 ? 0 : prev + 1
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
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {visibleImages.map((image, index) => (
              <div
                key={index}
                className="relative aspect-square cursor-pointer group overflow-hidden rounded-lg"
                onClick={() => openModal(index)}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
              </div>
            ))}
          </div>
          {hasMore && !showAll && (
            <div className="mt-10 text-center">
              <Button
                onClick={() => setShowAll(true)}
                variant="outline"
                size="lg"
                className="min-w-[160px]"
              >
                더보기
              </Button>
            </div>
          )}
        </div>
      </section>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-4xl w-full p-0">
          {selectedIndex !== null && (
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 text-white"
                onClick={goToPrevious}
                aria-label="이전 이미지"
              >
                <ChevronLeft className="h-6 w-6" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-black/50 hover:bg-black/70 text-white"
                onClick={goToNext}
                aria-label="다음 이미지"
              >
                <ChevronRight className="h-6 w-6" />
              </Button>
              <div className="relative aspect-video bg-stone-200">
                <Image
                  src={galleryImages[selectedIndex].src}
                  alt={galleryImages[selectedIndex].alt}
                  fill
                  className="object-contain"
                />
              </div>
              <div className="p-4">
                <DialogTitle>{galleryImages[selectedIndex].title}</DialogTitle>
                <DialogDescription className="mt-2">
                  {galleryImages[selectedIndex].alt}
                </DialogDescription>
                <div className="mt-4 text-sm text-stone-600 text-center">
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
