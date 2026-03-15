"use client"

import * as React from "react"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel"
  
const carouselImages = [
  { src: "/images/main/main-01.png", alt: "서초역 고시원 공용 주방 내부 모습", title: "초역세권 프리미엄 입지", subtitle: "합리적인 비용으로 편안하게 머무를 수 있습니다"},
  { src: "/images/main/main-02.png", alt: "강남 단기숙소 Elivingtel 공용 주방 사진", title: "단기 숙박부터 장기 거주까지", subtitle: "일정에 맞춰 자유롭게 이용 가능합니다"},
  { src: "/images/main/main-03.png", alt: "서초역 외국인 숙소 리빙텔 공용 주방 내부", title: "넓은 공용 주방", subtitle: "편하게 조리할 수 있는 공동 공간"},
  { src: "/images/main/main-04.png", alt: "서초역 고시원 주방 시설 모습", title: "개인·공용 샤워실 선택 가능", subtitle: "생활 스타일에 맞춰 편리하게 이용"},
  { src: "/images/main/main-05.png", alt: "강남 단기숙소 Elivingtel 주방 사진", title: "약60여 개 객실 운영", subtitle: "원하는 타입의 객실 빠른 안내 가능"},
]

export function MainCarousel() {
  return (
    <div className="relative w-full md:mx-auto md:w-[360px] md:h-[200px] lg:w-[1400px] lg:h-[560px] h-[200px]">
      <Carousel className="w-full h-full" opts={{ loop: true }}>
        <CarouselContent className="h-full">
          {carouselImages.map((image, index) => (
            <CarouselItem key={index} className={`relative h-full ${index === 1 ? 'hidden md:block' : ''}`}>
              <div className="relative w-full h-full overflow-hidden">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-[200px] md:w-[360px] md:h-[200px] lg:w-[1400px] lg:h-[560px] object-cover"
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
        <CarouselPrevious className="left-0 top-[52%] -translate-y-1/2" />
        <CarouselNext className="right-0 top-[52%] -translate-y-1/2" />
      </Carousel>
    </div>
  )
}
