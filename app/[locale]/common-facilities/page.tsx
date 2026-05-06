import type { Metadata } from "next"
import { CommonFacilitiesContent } from "./common-facilities-content"
import { buildPageMetadata } from "@/lib/page-metadata"
import { buildBreadcrumbJsonLd } from "@/lib/breadcrumb"
import { DEFAULT_LOCALE, isLocale, type Locale } from "@/lib/locale"
import { StructuredData } from "@/components/structured-data"

const BREADCRUMB: Record<Locale, string> = {
  ko: "공용시설",
  en: "Common Facilities",
  ja: "共用施設",
  zh: "公共设施",
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string }
}): Promise<Metadata> {
  return buildPageMetadata(
    {
      path: "/common-facilities",
      image: "/images/main/main-04.png",
      byLocale: {
        ko: {
          title: "공용시설 | 서초역 고시원 Elivingtel 무료 Wi-Fi·주방·세탁실",
          description:
            "서초역 고시원 Elivingtel 공용시설 — 무료 Wi-Fi, 공용 주방(밥/김치/라면/커피 무료), 세탁기 제공, 24시간 CCTV.",
          keywords: ["서초역 고시원 공용시설", "서초역 리빙텔", "강남 고시원 공용 주방"],
        },
        en: {
          title: "Common Facilities | Elivingtel Seocho Goshiwon",
          description:
            "Common facilities at Seocho goshiwon: free Wi-Fi, shared kitchen with free rice/kimchi/ramen/coffee, washer & dryer, 24h CCTV.",
          keywords: ["Seocho goshiwon common facilities", "Seoul shared kitchen accommodation"],
        },
        ja: {
          title: "共用施設 | 瑞草駅コシウォン Elivingtel",
          description:
            "瑞草駅コシウォンの共用施設：Wi-Fi無料、共用キッチン（ご飯・キムチ・ラーメン・コーヒー無料）、洗濯機、24時間CCTV。",
          keywords: ["ソウル コシウォン 共用施設", "ソウル 共用キッチン"],
        },
        zh: {
          title: "公共设施 | 瑞草站考试院 Elivingtel",
          description:
            "瑞草站考试院 Elivingtel 公共设施：免费 Wi-Fi、公共厨房（米饭/泡菜/方便面/咖啡免费）、洗衣机、24小时监控。",
          keywords: ["首尔 考试院 公共设施", "首尔 共用厨房"],
        },
      },
    },
    params.locale
  )
}

export default function CommonFacilitiesPage({ params }: { params: { locale: string } }) {
  const locale = (isLocale(params.locale) ? params.locale : DEFAULT_LOCALE) as Locale
  return (
    <>
      <StructuredData data={buildBreadcrumbJsonLd(locale, "/common-facilities", BREADCRUMB)} />
      <CommonFacilitiesContent />
    </>
  )
}
