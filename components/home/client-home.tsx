"use client"

import { MainCarousel } from "@/components/home/main-carousel"
import { KeywordsSection } from "@/components/home/keywords-section"
import { CommonFacilitiesSection } from "@/components/home/common-facilities-section"
import { PricingSection } from "@/components/home/pricing-section"
import { ContactCard } from "@/components/home/contact-card"
import { DirectionsCard } from "@/components/home/directions-card"
import { RoomTypesTabs } from "@/app/facilities/components/room-types-tabs"

import { IntroCardsSection } from "@/components/home/intro-cards-section"
import { DirectionsSection } from "@/components/home/directions-section"
import { FAQSection } from "@/components/home/faq-section"
import { StructuredData } from "@/components/structured-data"
import { useTranslation } from "react-i18next"

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { useEffect } from "react"

interface ClientHomeProps {
  structuredData: any
}

export default function ClientHome({ structuredData }: ClientHomeProps) {
  const { t } = useTranslation()

  useEffect(() => {
    const initAnimations = () => {
      gsap.registerPlugin(ScrollTrigger);
      gsap.set(".section1", {autoAlpha: 0});
      gsap.to(".section1", {autoAlpha: 1, duration: 2, scrollTrigger: {trigger: ".section1-container", start: "top 80%", once: true}});
      gsap.set(".section2", {autoAlpha: 0});
      gsap.to(".section2", {autoAlpha: 1, duration: 2, scrollTrigger: {trigger: ".section2-container", start: "top 80%", once: true}});
      gsap.set(".section3", {autoAlpha: 0});
      gsap.to(".section3", {autoAlpha: 1, duration: 2, scrollTrigger: {trigger: ".section3-container", start: "top 80%", once: true}});
    };
    initAnimations();
  }, []);

  return (
    <>
      <StructuredData data={structuredData} />
      <section className="relative" style={{backgroundImage: 'url("/images/bg/bg-default.png")', backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat'}}>
        <div className="container px-0 md:px-4">
          <div>
            <div className="md:col-span-2">
              <MainCarousel />
            </div>
          </div> 
        </div>
        <KeywordsSection />
      </section>
      <section className="h-screen flex items-center justify-center section1-container relative" style={{backgroundImage: 'url("/images/bg/bg-default.png")', backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat'}}>
        <div className="container">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center text-[#191f28] leading-[2] section1 whitespace-pre-wrap">{t("home.section1")}</h1>
        </div>
      </section>
      <section className="h-screen flex items-center justify-center section2-container relative">
        <div className="container">
          <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-center text-[#191f28] leading-[2] section2 whitespace-pre-wrap">{t("home.section2")}</p>
        </div>
      </section>
      <section className="h-screen flex items-center justify-center section3-container relative">
        <div className="container">
          <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-center text-[#191f28] leading-[2] section3 whitespace-pre-wrap">{t("home.section3")}</p>
        </div>
      </section>
      <IntroCardsSection />
      <CommonFacilitiesSection />
      <div className="max-w-4xl mx-auto px-4"> 
        <RoomTypesTabs />
      </div>
      {/* <PricingSection /> */}
      <DirectionsSection />
      <FAQSection />
   </>
  )
}
