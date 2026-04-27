import type { Metadata } from "next"
import { LocationContent } from "./location-content"

export const metadata: Metadata = {
  title:
    "서초역 고시원 Elivingtel 오시는길 | Location & Directions · 1-min from Seocho Stn",
  description:
    "서초역 1번 출구 도보 1분, 교대역 도보 5분. 서울특별시 서초구 반포대로30길 12-3 서광빌딩 2층. Directions to Elivingtel — 1-min walk from Seocho Station Exit 1 (Line 2), 5-min from Gyodae Station (Line 3). アクセス / 交通指南.",
  keywords: [
    "서초역 고시원 위치",
    "서초역 리빙텔 위치",
    "강남 고시원 위치",
    "서초 단기 숙소 위치",
    "서초역 외국인 숙소 오시는길",
    "Seocho Station goshiwon location",
    "Seocho Station Exit 1 accommodation",
    "Gangnam Seoul subway hotel",
    "Seoul Line 2 accommodation",
    "ソウル 瑞草駅 アクセス",
    "首尔 瑞草站 交通",
  ],
  alternates: {
    canonical: "/location",
    languages: {
      ko: "/location",
      en: "/location",
      ja: "/location",
      "zh-CN": "/location",
      "x-default": "/location",
    },
  },
  openGraph: {
    title: "Location & Directions | 서초역 고시원 Elivingtel 오시는길",
    description:
      "1-min walk from Seocho Station Exit 1 (Line 2), 5-min from Gyodae Station (Line 3).",
    url: "/location",
    images: ["/images/main/main-06.png"],
    locale: "ko_KR",
    alternateLocale: ["en_US", "ja_JP", "zh_CN"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Location | Elivingtel Seocho Goshiwon",
    description: "1-min walk from Seocho Station Exit 1, Line 2.",
    images: ["/images/main/main-06.png"],
  },
}

export default function LocationPage() {
  return <LocationContent />
}
