import type { Metadata } from "next"
import { FacilitiesContent } from "./facilities-content"
import { buildPageMetadata } from "@/lib/page-metadata"
import { buildBreadcrumbJsonLd } from "@/lib/breadcrumb"
import { DEFAULT_LOCALE, isLocale, type Locale } from "@/lib/locale"
import { StructuredData } from "@/components/structured-data"

const BREADCRUMB: Record<Locale, string> = {
  ko: "시설안내",
  en: "Rooms & Facilities",
  ja: "施設・客室",
  zh: "设施与房型",
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string }
}): Promise<Metadata> {
  return buildPageMetadata(
    {
      path: "/facilities",
      image: "/images/main/main-03.png",
      byLocale: {
        ko: {
          title: "시설안내 | 서초역 고시원 Elivingtel 객실 타입",
          description:
            "서초역 고시원 Elivingtel 객실 타입 안내 — 개인 샤워실, 외창, 복도방 등 다양한 옵션. 무료 Wi-Fi와 중앙 냉난방 완비.",
          keywords: ["서초역 고시원 시설", "서초역 리빙텔 객실", "강남 고시원 객실", "서초 단기 숙소"],
        },
        en: {
          title: "Rooms & Facilities | Elivingtel Seocho Goshiwon",
          description:
            "Rooms at Seocho Station goshiwon: private/shared shower, window/corridor rooms, all with free Wi-Fi & central HVAC.",
          keywords: ["Seocho goshiwon rooms", "Seoul private room", "Gangnam single room rent"],
        },
        ja: {
          title: "施設・客室タイプ | 瑞草駅コシウォン Elivingtel",
          description:
            "瑞草駅コシウォンの客室タイプ：個別シャワー・窓付き・廊下側など多彩なオプション。Wi-Fi・冷暖房完備。",
          keywords: ["ソウル コシウォン 部屋", "瑞草駅 個室", "江南 単身 部屋"],
        },
        zh: {
          title: "设施与房型 | 瑞草站考试院 Elivingtel",
          description:
            "瑞草站考试院 Elivingtel 房型介绍：独立淋浴・有窗户・走廊房等多种选择。免费 Wi-Fi 与中央空调。",
          keywords: ["首尔 考试院 房型", "首尔 单人 房间", "江南 月租"],
        },
      },
    },
    params.locale
  )
}

export default function FacilitiesPage({ params }: { params: { locale: string } }) {
  const locale = (isLocale(params.locale) ? params.locale : DEFAULT_LOCALE) as Locale
  return (
    <>
      <StructuredData data={buildBreadcrumbJsonLd(locale, "/facilities", BREADCRUMB)} />
      <FacilitiesContent />
    </>
  )
}
