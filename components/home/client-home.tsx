"use client"

import { MainCarousel } from "@/components/home/main-carousel"
import { KeywordsSection } from "@/components/home/keywords-section"
import { CommonFacilitiesSection } from "@/components/home/common-facilities-section"
import { RoomTypesTabs } from "@/app/facilities/components/room-types-tabs"

import { IntroCardsSection } from "@/components/home/intro-cards-section"
import { DirectionsSection } from "@/components/home/directions-section"
import { FAQSection } from "@/components/home/faq-section"
import { StructuredData } from "@/components/structured-data"
import { useTranslation } from "react-i18next"

import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

import { useEffect } from "react"

interface ClientHomeProps {
  structuredData: any
}

export default function ClientHome({ structuredData }: ClientHomeProps) {
  const { t } = useTranslation()

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReducedMotion) return

    gsap.registerPlugin(ScrollTrigger)
    gsap.set(".value-statement", { autoAlpha: 0, y: 32 })
    gsap.to(".value-statement", {
      autoAlpha: 1,
      y: 0,
      duration: 1.1,
      stagger: 0.2,
      ease: "power3.out",
      scrollTrigger: { trigger: ".value-statements", start: "top 80%", once: true },
    })
  }, [])

  return (
    <>
      <StructuredData data={structuredData} />

      {/* Hero */}
      <section className="relative">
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
              <div key={idx} className="value-statement">
                <div className="flex flex-col md:flex-row md:items-start gap-6 md:gap-12">
                  <div className="md:w-32 shrink-0">
                    <span className="block text-5xl md:text-6xl font-bold text-accent/90 tracking-tight leading-none">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="block w-12 h-px bg-neutral-300 mt-5" />
                  </div>
                  <h3 className="flex-1 text-2xl md:text-3xl lg:text-4xl font-bold text-neutral-900 leading-[1.3] tracking-tight whitespace-pre-wrap text-balance">
                    {text}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <IntroCardsSection />
      <CommonFacilitiesSection />

      <section className="bg-white">
        <div className="container">
          <RoomTypesTabs />
        </div>
      </section>

      <DirectionsSection />
      <FAQSection />
    </>
  )
}
