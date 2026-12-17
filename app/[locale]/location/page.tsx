import type { Metadata } from "next"
import { LocationContent } from "./location-content"
import { buildPageMetadata } from "@/lib/page-metadata"
import { buildBreadcrumbJsonLd } from "@/lib/breadcrumb"
import { DEFAULT_LOCALE, isLocale, type Locale } from "@/lib/locale"
import { StructuredData } from "@/components/structured-data"

const BREADCRUMB: Record<Locale, string> = {
  ko: "오시는길",
  en: "Location",
  ja: "アクセス",
  zh: "交通指南",
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string }
}): Promise<Metadata> {
  return buildPageMetadata(
    {
      path: "/location",
      image: "/images/main/main-06.png",
      byLocale: {
        ko: {
          title: "오시는길 | 서초역 1번 출구 도보 1분 Elivingtel",
          description:
            "서초역 1번 출구 도보 1분, 교대역 도보 5분. 서울특별시 서초구 반포대로30길 12-3 서광빌딩 2층.",
          keywords: ["서초역 고시원 위치", "서초역 리빙텔 위치", "서초역 외국인 월세방 오시는길"],
        },
        en: {
          title: "Location & Directions | Monthly Rooms near Seocho Station (Line 2)",
          description:
            "1-min walk from Seocho Station Exit 1 (Line 2), 5-min from Gyodae Station (Line 3). 12-3 Banpo-daero 30-gil, 2F, Seocho-gu, Seoul. Easy access to Gangnam, Express Bus Terminal & Seoul Arts Center.",
          keywords: [
            "Seoul monthly rooms near subway Line 2",
            "Seoul monthly rooms near Seocho Station",
            "Gangnam Seoul hotel near subway",
            "monthly rooms near Express Bus Terminal Seoul",
            "monthly rooms near Seoul Arts Center",
          ],
        },
        ja: {
          title: "アクセス | ソウル地下鉄2号線・瑞草駅徒歩1分 Elivingtel",
          description:
            "地下鉄2号線・瑞草駅1番出口より徒歩1分、3号線・教大駅から徒歩5分。ソウル特別市瑞草区盤浦大路30ギル12-3 2階。江南エリア・高速ターミナル・芸術の殿堂へのアクセス良好。",
          keywords: [
            "ソウル 地下鉄2号線 月極個室",
            "瑞草駅 近く 月極 個室",
            "江南 駅 近く ホテル",
            "高速ターミナル 近く 月極個室",
            "芸術の殿堂 近く 月極 個室",
          ],
        },
        zh: {
          title: "交通指南 | 首尔地铁2号线瑞草站步行1分 Elivingtel",
          description:
            "地铁2号线瑞草站1号出口步行1分钟，3号线教大站步行5分钟。首尔特别市瑞草区盘浦大路30街12-3 2层。前往江南地区、高速巴士客运站、艺术殿堂交通便利。",
          keywords: [
            "首尔地铁2号线 月租房间",
            "瑞草站 附近 月租房间",
            "江南 地铁 附近 酒店",
            "高速巴士客运站 附近 月租房间",
            "艺术殿堂 附近 月租房间",
          ],
        },
      },
    },
    params.locale
  )
}

export default function LocationPage({ params }: { params: { locale: string } }) {
  const locale = (isLocale(params.locale) ? params.locale : DEFAULT_LOCALE) as Locale
  return (
    <>
      <StructuredData data={buildBreadcrumbJsonLd(locale, "/location", BREADCRUMB)} />
      <LocationContent />
    </>
  )
}
