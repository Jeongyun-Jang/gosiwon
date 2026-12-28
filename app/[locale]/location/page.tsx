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
            "서초역 도보 1분, 교대역 도보 5분. 백석대학교 방배캠퍼스(서울캠퍼스)와 백석예술대학교 통학에 편리한 서초 고시원·월세방.",
          keywords: [
            "서초역 고시원 위치",
            "서초역 리빙텔 위치",
            "서초역 외국인 월세방 오시는길",
            "백석대학교 방배캠퍼스 고시원",
            "백석대학교 서울캠퍼스 월세방",
            "백석예술대학교 근처 자취방",
          ],
        },
        en: {
          title: "Location & Directions | Monthly Rooms near Seocho Station (Line 2)",
          description:
            "Monthly rooms 1 minute from Seocho Station, with convenient access to Baekseok University Bangbae Campus (Seoul Campus) and Baekseok Arts University.",
          keywords: [
            "Seoul monthly rooms near subway Line 2",
            "Seoul monthly rooms near Seocho Station",
            "Gangnam Seoul hotel near subway",
            "monthly rooms near Express Bus Terminal Seoul",
            "monthly rooms near Seoul Arts Center",
            "rooms near Baekseok University Bangbae Campus",
            "Baekseok University Seoul Campus housing",
            "monthly rooms near Baekseok Arts University",
          ],
        },
        ja: {
          title: "アクセス | ソウル地下鉄2号線・瑞草駅徒歩1分 Elivingtel",
          description:
            "瑞草駅徒歩1分の月極個室。白石大学 方背キャンパス（ソウルキャンパス）・白石芸術大学への通学にも便利な立地です。",
          keywords: [
            "ソウル 地下鉄2号線 月極個室",
            "瑞草駅 近く 月極 個室",
            "江南 駅 近く ホテル",
            "高速ターミナル 近く 月極個室",
            "芸術の殿堂 近く 月極 個室",
            "白石大学 方背キャンパス 月極 個室",
            "白石大学 ソウルキャンパス 住居",
            "白石芸術大学 近く 月極 個室",
          ],
        },
        zh: {
          title: "交通指南 | 首尔地铁2号线瑞草站步行1分 Elivingtel",
          description:
            "瑞草站附近的月租房间，前往白石大学方背校区（首尔校区）和白石艺术大学交通便利。",
          keywords: [
            "首尔地铁2号线 月租房间",
            "瑞草站 附近 月租房间",
            "江南 地铁 附近 酒店",
            "高速巴士客运站 附近 月租房间",
            "艺术殿堂 附近 月租房间",
            "白石大学 方背校区 月租房",
            "白石大学 首尔校区 住宿",
            "白石艺术大学 附近 月租房",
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
