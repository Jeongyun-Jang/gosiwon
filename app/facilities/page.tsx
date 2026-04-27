import type { Metadata } from "next"
import { FacilitiesContent } from "./facilities-content"

export const metadata: Metadata = {
  title:
    "서초역 고시원 Elivingtel 시설안내 | Rooms & Facilities · Seocho Gangnam Seoul",
  description:
    "서초역 고시원 Elivingtel 객실 타입 안내 — 개인 샤워실, 외창, 복도방 등 다양한 옵션. Rooms at Seocho Station goshiwon: private/shared shower, window/corridor rooms, all with free Wi-Fi & central HVAC. 房型介绍 / 客室タイプのご案内.",
  keywords: [
    "서초역 고시원 시설",
    "서초역 리빙텔 객실",
    "강남 고시원 객실",
    "서초 단기 숙소",
    "서초역 원룸텔",
    "Seocho goshiwon rooms",
    "Seoul private room",
    "Gangnam single room rent",
    "Seoul accommodation rooms",
    "ソウル コシウォン 部屋",
    "首尔 考试院 房型",
  ],
  alternates: {
    canonical: "/facilities",
    languages: {
      ko: "/facilities",
      en: "/facilities",
      ja: "/facilities",
      "zh-CN": "/facilities",
      "x-default": "/facilities",
    },
  },
  openGraph: {
    title: "Rooms & Facilities | 서초역 고시원 Elivingtel 시설안내",
    description:
      "Private/shared shower, external/internal window options. Free Wi-Fi, central HVAC. 다양한 객실 타입 제공.",
    url: "/facilities",
    images: ["/images/main/main-03.png"],
    locale: "ko_KR",
    alternateLocale: ["en_US", "ja_JP", "zh_CN"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rooms & Facilities | Elivingtel Seocho Goshiwon",
    description: "Private/shared shower options with free Wi-Fi & HVAC.",
    images: ["/images/main/main-03.png"],
  },
}

export default function FacilitiesPage() {
  return <FacilitiesContent />
}
