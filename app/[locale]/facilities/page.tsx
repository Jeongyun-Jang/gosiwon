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
          title: "Rooms & Facilities | Cheap Gangnam Seoul Private Rooms (Monthly Rental)",
          description:
            "Affordable private rooms in Gangnam Seoul near Seocho Station — private/shared shower, window/corridor options. Free Wi-Fi & central HVAC. Monthly rental and long-term stay, foreigners welcome.",
          keywords: [
            "Seoul private room monthly rental",
            "cheap private room Seoul Gangnam",
            "Gangnam single room rent",
            "Seoul monthly rental for foreigners",
            "Seoul long term stay room",
          ],
        },
        ja: {
          title: "客室タイプ | ソウル江南の安い個室・月極/長期滞在",
          description:
            "ソウル江南・瑞草駅近くの個室紹介：個別シャワー・窓付き・廊下側など多彩なオプション。Wi-Fi・冷暖房完備。月極アパート・長期滞在の外国人歓迎。",
          keywords: [
            "ソウル 安い 個室",
            "江南 月極 個室",
            "ソウル 長期 滞在 個室",
            "瑞草駅 個室",
            "ソウル 単身 部屋 外国人",
          ],
        },
        zh: {
          title: "房型介绍 | 首尔江南便宜个人房间・月租/长期住宿",
          description:
            "首尔江南瑞草站附近便宜个人房间：独立淋浴・有窗户・走廊房等多种选择。免费 Wi-Fi 与中央空调。月租公寓·长期住宿，外国人欢迎。",
          keywords: [
            "首尔 单人 房间 便宜",
            "首尔 月租 个人房间",
            "江南 月租 房间 外国人",
            "首尔 长期 住宿 房间",
            "首爾 月租 房間",
          ],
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
