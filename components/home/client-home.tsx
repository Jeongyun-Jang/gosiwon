"use client"

import { MainCarousel } from "@/components/home/main-carousel"
import { KeywordsSection } from "@/components/home/keywords-section"
import { CommonFacilitiesSection } from "@/components/home/common-facilities-section"
import { RoomTypesTabs } from "@/app/[locale]/facilities/components/room-types-tabs"
import { GallerySection } from "@/app/[locale]/facilities/components/gallery-section"

import { IntroCardsSection } from "@/components/home/intro-cards-section"
import { StayTypesSection } from "@/components/home/stay-types-section"
import { DirectionsSection } from "@/components/home/directions-section"
import { FAQSection } from "@/components/home/faq-section"
import { HomeCtaSection } from "@/components/home/home-cta-section"
import { StructuredData } from "@/components/structured-data"
import { Reveal } from "@/components/reveal"
import { useTranslation } from "react-i18next"

type JsonLd = Record<string, unknown>

interface ClientHomeProps {
  structuredData: JsonLd | JsonLd[]
}

export default function ClientHome({ structuredData }: ClientHomeProps) {
  const { t } = useTranslation()

  return (
    <>
      <StructuredData data={structuredData} />

      {/* Hero */}
      <section className="relative">
        <h1 className="sr-only">{t("home.h1")}</h1>
        <MainCarousel />
        <KeywordsSection />
      </section>

      {/* Value statements */}
      <section
        className="value-statements section bg-white"
        aria-labelledby="value-statements-heading"
      >
        <h2 id="value-statements-heading" className="sr-only">
          {t("home.title")}
        </h2>
        <div className="container">
          <div className="max-w-4xl mx-auto space-y-20 md:space-y-28">
            {[t("home.section1"), t("home.section2"), t("home.section3")].map((text, idx) => (
              <Reveal key={idx} variant="up" delay={idx * 120} duration={900}>
                <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-12">
                  <div className="md:w-32 shrink-0">
                    <span className="block text-4xl md:text-5xl font-bold text-accent/90 tracking-tight leading-none">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="block w-12 h-px bg-neutral-300 mt-5" />
                  </div>
                  <h3 className="flex-1 text-xl md:text-3xl lg:text-4xl font-bold text-neutral-900 leading-[1.3] tracking-tight whitespace-pre-wrap text-balance">
                    {text}
                  </h3>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* <IntroCardsSection /> */}

      <section className="bg-white">
        <div className="container">
          <RoomTypesTabs />
        </div>
        <GallerySection />        
      </section>

      <CommonFacilitiesSection />

      <StayTypesSection />

      <DirectionsSection />
      <FAQSection />
      <HomeCtaSection />
    </>
  )
}
