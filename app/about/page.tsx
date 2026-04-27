import type { Metadata } from "next"
import { AboutContent } from "./about-content"

export const metadata: Metadata = {
  title:
    "서초역 고시원 Elivingtel 소개 | About Elivingtel · Seocho Goshiwon, Gangnam Seoul",
  description:
    "서초역 고시원 Elivingtel 소개. 강남·서초 단기숙소·외국인 환영 리빙텔, 영어·일본어·중국어 응대. About Seocho Station goshiwon Elivingtel — affordable private rooms in Gangnam, Seoul, with multilingual staff (EN / JA / ZH / KO), 24h security, sprinkler & CCTV. ソウル江南の短期滞在·首尔江南短租房间.",
  keywords: [
    "서초역 고시원 소개",
    "서초역 리빙텔",
    "강남 고시원",
    "서초 단기 숙소",
    "서초역 외국인 숙소",
    "Seocho goshiwon about",
    "Seocho Station accommodation",
    "Gangnam short term stay Seoul",
    "Seoul accommodation for foreigners",
    "ソウル コシウォン 紹介",
    "首尔 考试院 介绍",
  ],
  alternates: {
    canonical: "/about",
    languages: {
      ko: "/about",
      en: "/about",
      ja: "/about",
      "zh-CN": "/about",
      "x-default": "/about",
    },
  },
  openGraph: {
    title: "About Elivingtel | 서초역 고시원 소개 · Gangnam Seoul Goshiwon",
    description:
      "Affordable private rooms in Gangnam, Seoul with multilingual staff (EN / JA / ZH / KO). 강남 단기숙소·외국인 환영 리빙텔.",
    url: "/about",
    images: ["/images/main/main-02.png"],
    locale: "ko_KR",
    alternateLocale: ["en_US", "ja_JP", "zh_CN"],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Elivingtel | Seocho Goshiwon, Gangnam Seoul",
    description:
      "Multilingual goshiwon in Gangnam — EN / JA / ZH / KO. 외국인 환영 리빙텔.",
    images: ["/images/main/main-02.png"],
  },
}

export default function AboutPage() {
  return <AboutContent />
}
