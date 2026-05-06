"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { useTranslation } from "react-i18next"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Button } from "@/components/ui/button"
import { ArrowRight, MapPin, Phone } from "lucide-react"
import type { UseEmblaCarouselType } from "embla-carousel-react"
import { useLocalizedHref } from "@/lib/use-locale"

type EmblaApi = UseEmblaCarouselType[1]

export function MainCarousel() {
  const { t } = useTranslation()
  const href = useLocalizedHref()
  const [api, setApi] = React.useState<EmblaApi | undefined>(undefined)
  const [current, setCurrent] = React.useState(0)
  const [count, setCount] = React.useState(0)

  const carouselImages = [
    {
      src: "/images/main/main-01.png",
      alt: t("carousel.slide1.alt"),
      title: t("carousel.slide1.title"),
      subtitle: t("carousel.slide1.subtitle"),
    },
    {
            src: "/images/main/main-05.png",

      alt: t("carousel.slide3.alt"),
      title: t("carousel.slide3.title"),
      subtitle: t("carousel.slide3.subtitle"),
    },
    {
      src: "/images/main/main-04.png",
      alt: t("carousel.slide4.alt"),
      title: t("carousel.slide4.title"),
      subtitle: t("carousel.slide4.subtitle"),
    },
    {
      src: "/images/main/main-03.png",
      alt: t("carousel.slide5.alt"),
      title: t("carousel.slide5.title"),
      subtitle: t("carousel.slide5.subtitle"),
    },
  ]

  React.useEffect(() => {
    if (!api) return
    setCount(api.scrollSnapList().length)
    setCurrent(api.selectedScrollSnap())
    const onSelect = () => setCurrent(api.selectedScrollSnap())
    api.on("select", onSelect)
    return () => {
      api.off("select", onSelect)
    }
  }, [api])

  return (
    <div className="relative w-full">
      <Carousel
        className="w-full"
        opts={{ loop: true }}
        setApi={setApi}
      >
        <CarouselContent className="ml-0">
          {carouselImages.map((image, index) => {
            const isActive = current === index
            return (
              <CarouselItem key={index} className="pl-0 relative">
                <div className="relative w-full h-[560px] md:h-[640px] lg:h-[720px] overflow-hidden">
                  {/* Mobile: solid accent background (image hidden) */}
                  <div className="absolute inset-0 md:hidden bg-accent/10" />

                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    priority={index === 0}
                    sizes="100vw"
                    className={`hidden md:block object-cover transition-transform duration-[6000ms] ease-out ${
                      isActive ? "scale-105" : "scale-100"
                    }`}
                  />
                  {/* Layered gradient overlay (desktop only) */}
                  <div className="absolute inset-0 hidden md:block bg-gradient-to-t from-black/70 via-black/30 to-black/20" />
                  <div className="absolute inset-0 hidden md:block bg-gradient-to-r from-black/50 via-transparent to-transparent" />

                  {/* Hero content */}
                  <div className="absolute inset-0 flex items-center">
                    <div className="container">
                      <div
                        key={`${index}-${isActive ? "in" : "out"}`}
                        className={`max-w-2xl text-neutral-900 md:text-white ${
                          isActive ? "fade-in-up" : "opacity-0"
                        }`}
                      >
                        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900/5 md:bg-white/15 backdrop-blur-md border border-neutral-900/10 md:border-white/20 text-xs font-medium tracking-wide mb-5 md:mb-6">
                          <MapPin className="h-3.5 w-3.5" />
                          {t("home_extras.carousel_location_badge")}
                        </span>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight mb-4 md:mb-5 text-balance">
                          {image.title}
                        </h2>
                        <p className="text-base md:text-xl text-neutral-600 md:text-white/85 leading-relaxed max-w-xl mb-7 md:mb-9">
                          {image.subtitle}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-3">
                          <Link href={href("/contact")}>
                            <Button
                              size="lg"
                              className="group w-full sm:w-auto bg-neutral-900 md:bg-white text-white md:text-neutral-900 hover:bg-neutral-800 md:hover:bg-white shadow-elevated"
                            >
                              {t("home_extras.carousel_cta_inquiry")}
                              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                            </Button>
                          </Link>
                          <a href="tel:01032044961">
                            <Button
                              variant="outline"
                              size="lg"
                              className="bg-white w-full sm:w-auto bg-transparent md:bg-white/10 border-neutral-300 md:border-white/30 text-neutral-900 md:text-white hover:bg-neutral-900 md:hover:bg-white hover:text-white md:hover:text-neutral-900 backdrop-blur-md"
                            >
                              <Phone className="h-4 w-4" />
                              010-3204-4961
                            </Button>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            )
          })}
        </CarouselContent>

        {/* Nav buttons */}
        <CarouselPrevious className="hidden md:flex left-6 h-12 w-12 bg-white/10 border-white/30 text-white hover:bg-white hover:text-neutral-900 backdrop-blur-md" />
        <CarouselNext className="hidden md:flex right-6 h-12 w-12 bg-white/10 border-white/30 text-white hover:bg-white hover:text-neutral-900 backdrop-blur-md" />
      </Carousel>

      {/* Slide indicators */}
      <div className="absolute bottom-6 md:bottom-8 left-0 right-0 flex justify-center gap-2 z-10">
        {Array.from({ length: count }).map((_, idx) => (
          <button
            key={idx}
            onClick={() => api?.scrollTo(idx)}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === current
                ? "w-8 bg-neutral-900 md:bg-white"
                : "w-1.5 bg-neutral-400 md:bg-white/50 hover:bg-neutral-600 md:hover:bg-white/75"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
