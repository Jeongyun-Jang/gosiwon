import type { Metadata } from "next"
import { CommonFacilitiesContent } from "./common-facilities-content"

export const metadata: Metadata = {
  title:
    "서초역 고시원 Elivingtel 공용시설 | Common Facilities · Free Wi-Fi, Kitchen, Laundry",
  description:
    "서초역 고시원 Elivingtel 공용시설 — 무료 Wi-Fi, 공용 주방(밥/김치 무료), 세탁기·건조기, 24시간 CCTV. Common facilities at Seocho goshiwon: free Wi-Fi, shared kitchen with free rice/kimchi/ramen/coffee, washer & dryer, 24h CCTV. 共用施設 / 公共设施.",
  keywords: [
    "서초역 고시원 공용시설",
    "서초역 리빙텔",
    "강남 고시원 공용 주방",
    "서초 단기 숙소",
    "서초역 외국인 숙소",
    "Seocho goshiwon common facilities",
    "Seoul shared kitchen accommodation",
    "Seoul shared laundry stay",
    "ソウル コシウォン 共用施設",
    "首尔 考试院 公共设施",
  ],
  alternates: {
    canonical: "/common-facilities",
    languages: {
      ko: "/common-facilities",
      en: "/common-facilities",
      ja: "/common-facilities",
      "zh-CN": "/common-facilities",
      "x-default": "/common-facilities",
    },
  },
  openGraph: {
    title: "Common Facilities | 서초역 고시원 Elivingtel 공용시설",
    description:
      "Free Wi-Fi, shared kitchen with free rice & kimchi, washer/dryer, 24h CCTV. 무료 Wi-Fi · 공용 주방 · 세탁실 · 보안.",
    url: "/common-facilities",
    images: ["/images/main/main-04.png"],
    locale: "ko_KR",
    alternateLocale: ["en_US", "ja_JP", "zh_CN"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Common Facilities | Elivingtel Seocho Goshiwon",
    description: "Free Wi-Fi, kitchen, laundry, 24h CCTV.",
    images: ["/images/main/main-04.png"],
  },
}

export default function CommonFacilitiesPage() {
  return <CommonFacilitiesContent />
}
