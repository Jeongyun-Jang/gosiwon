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
          title: "Common Facilities | Gangnam Monthly Rooms · Kitchen & Laundry",
          description:
            "Common facilities at our Gangnam monthly rooms near Seocho Station: free Wi-Fi, shared kitchen with free rice/kimchi/ramen/coffee, washer & dryer, 24h CCTV. Suitable for long-term residents.",
          keywords: [
            "Seoul monthly room shared kitchen",
            "Seoul long stay free Wi-Fi",
            "Gangnam monthly room laundry",
            "Seoul monthly rental amenities",
          ],
        },
        ja: {
          title: "共用施設 | ソウル江南の月極個室・共用キッチン/洗濯機",
          description:
            "ソウル江南・瑞草駅近くの月極個室の共用施設：Wi-Fi無料、共用キッチン（ご飯・キムチ・ラーメン・コーヒー無料）、洗濯機、24時間CCTV。長期居住の方にも快適。",
          keywords: [
            "ソウル 共用キッチン 月極個室",
            "ソウル 長期 滞在 設備",
            "江南 月極個室 ランドリー",
            "ソウル 月極 アパート 設備",
          ],
        },
        zh: {
          title: "公共设施 | 首尔江南月租个人房间・公共厨房/洗衣机",
          description:
            "首尔江南瑞草站附近月租个人房间的公共设施：免费 Wi-Fi、公共厨房（米饭/泡菜/方便面/咖啡免费）、洗衣机、24小时监控。适合长期居住者。",
          keywords: [
            "首尔 共用厨房 住宿",
            "首尔 长期 住宿 设施",
            "江南 便宜 住宿 洗衣机",
            "首尔 月租 公寓 设施",
          ],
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
