"use client"

import * as React from "react"
import { useTranslation } from "react-i18next"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"

export function MainCarousel() {
  const { t } = useTranslation()

  const carouselImages = [
    { 
      src: "/images/main/main-01.png", 
      alt: t("carousel.slide1.alt"), 
      title: t("carousel.slide1.title"), 
      subtitle: t("carousel.slide1.subtitle")
    },
    { 
      src: "/images/main/main-02.png", 
      alt: t("carousel.slide2.alt"), 
      title: t("carousel.slide2.title"), 
      subtitle: t("carousel.slide2.subtitle")
    },
    { 
      src: "/images/main/main-03.png", 
      alt: t("carousel.slide3.alt"), 
      title: t("carousel.slide3.title"), 
      subtitle: t("carousel.slide3.subtitle")
    },
    { 
      src: "/images/main/main-04.png", 
      alt: t("carousel.slide4.alt"), 
      title: t("carousel.slide4.title"), 
      subtitle: t("carousel.slide4.subtitle")
    },
    { 
      src: "/images/main/main-05.png", 
      alt: t("carousel.slide5.alt"), 
      title: t("carousel.slide5.title"), 
      subtitle: t("carousel.slide5.subtitle")
    },
  ]
  return (
    <div className="relative w-full md:mx-auto md:w-[1024px] md:h-[432px] lg:w-[1024px] lg:h-[432px] h-[432px]">
      <Carousel className="w-full h-full" opts={{ loop: true }}>
        <CarouselContent className="h-full">
          {carouselImages.map((image, index) => (
            <CarouselItem key={index} className={`relative h-full ${index === 1 ? 'hidden md:block' : ''}`}>
              <div className="relative w-full h-full overflow-hidden">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-[432px] md:w-[1024px] md:h-[432px] lg:w-[1024px] lg:h-[432px] object-cover"
                  onError={(e) => {
                    console.error(`Failed to load image: ${image.src}`);
                    console.error('Error:', e);
                  }}
                  onLoad={() => {
                    console.log(`Successfully loaded image: ${image.src}`);
                  }}
                />
                {/* Absolutely positioned text on the left side */}
                <div className="absolute left-4 md:left-20 top-1/2 -translate-y-1/2 z-10 text-white">
                  <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-2 md:mb-4 drop-shadow-lg">
                    {image.title}
                  </h2>
                  <p className="text-sm md:text-xl drop-shadow-md">
                    {image.subtitle}
                  </p>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-1 top-[52%] -translate-y-1/2" />
        <CarouselNext className="right-1 top-[52%] -translate-y-1/2" />
      </Carousel>
    </div>
  )
}
