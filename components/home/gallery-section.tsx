"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ChevronLeft, ChevronRight } from "lucide-react"

const PREVIEW_COUNT = 3

const galleryImages = [
  { src: "/images/common/1.jpeg", alt: "서초역 고시원 공용 주방 내부 모습", title: "주방 1"},
  { src: "/images/common/2.jpeg", alt: "강남 단기숙소 Elivingtel 공용 주방 사진", title: "주방 2"},
  { src: "/images/common/3.jpeg", alt: "서초역 외국인 숙소 리빙텔 공용 주방 내부", title: "주방 3"},
  { src: "/images/common/4.jpeg", alt: "서초역 고시원 주방 시설 모습", title: "주방 4"},
  { src: "/images/common/5.jpeg", alt: "강남 단기숙소 Elivingtel 주방 사진", title: "주방 5"},
  { src: "/images/common/6.jpeg", alt: "서초역 고시원 공용 주방 내부 사진", title: "주방 6"},
  { src: "/images/room/1-1.jpeg", alt: "서초역 고시원 개인실 내부 모습", title: "객실 1" },
  { src: "/images/room/1-2.jpeg", alt: "강남 단기숙소 Elivingtel 방 사진", title: "객실 2" },
  { src: "/images/room/1-3.jpeg", alt: "서초역 외국인 숙소 리빙텔 내부", title: "객실 3" },
  { src: "/images/room/1-4.jpeg", alt: "서초역 고시원 객실 내부 모습", title: "객실 4" },
  { src: "/images/room/1-5.jpeg", alt: "강남 단기숙소 Elivingtel 개인실 사진", title: "객실 5" },
  //{ src: "/images/room/1-6.jpeg", alt: "객실 이미지 6", title: "객실 6" },
  { src: "/images/room/1-7.jpeg", alt: "서초역 고시원 리빙텔 방 내부", title: "객실 7" },
  { src: "/images/room/1-8.jpeg", alt: "강남 단기숙소 Elivingtel 객실 사진", title: "객실 8" },
]

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = React.useState<number | null>(null)
  const [isOpen, setIsOpen] = React.useState(false)
  const [currentIndex, setCurrentIndex] = React.useState(0)

  const previewIndices = React.useMemo(() => {
    return Array.from({ length: PREVIEW_COUNT }, (_, i) => {
      return (currentIndex + i) % galleryImages.length
    })
  }, [currentIndex])

  const previewImages = React.useMemo(() => {
    return previewIndices.map((index) => galleryImages[index])
  }, [previewIndices])

  const openModal = (index: number) => {
    setSelectedIndex(index)
    setIsOpen(true)
  }

  const closeModal = () => {
    setIsOpen(false)
    setSelectedIndex(null)
  }

  const goToPreviousPreview = React.useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1))
  }, [])

  const goToNextPreview = React.useCallback(() => {
    setCurrentIndex((prev) => (prev === galleryImages.length - 1 ? 0 : prev + 1))
  }, [])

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
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
            {/* <h2 className="text-3xl font-bold text-stone-900">시설 미리보기</h2> */}
            <Link href="/facilities">
              <Button variant="outline" size="lg" className="min-w-[120px]">
                더보기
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
                aria-label="이전 이미지"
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
                aria-label="다음 이미지"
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
              {/* 전체 이미지 썸네일 스트립 - 클릭시 해당 이미지로 이동 */}
              <div className="p-3 border-t border-stone-200 bg-stone-50">
                <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
                  {galleryImages.map((image, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setSelectedIndex(index)}
                      className={cn(
                        "relative shrink-0 w-16 h-16 rounded-md overflow-hidden border-2 transition-colors",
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
              <div className="p-4">
                <DialogTitle>{galleryImages[selectedIndex].title}</DialogTitle>
                <DialogDescription className="mt-2">
                  {galleryImages[selectedIndex].alt}
                </DialogDescription>
                <div className="mt-2 text-sm text-stone-600 text-center">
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
