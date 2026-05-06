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
          keywords: ["서초역 고시원 위치", "서초역 리빙텔 위치", "서초역 외국인 숙소 오시는길"],
        },
        en: {
          title: "Location & Directions | Elivingtel Seocho Goshiwon",
          description:
            "1-min walk from Seocho Station Exit 1 (Line 2), 5-min from Gyodae Station (Line 3). 12-3 Banpo-daero 30-gil, 2F, Seocho-gu, Seoul.",
          keywords: ["Seocho Station goshiwon location", "Gangnam Seoul subway hotel"],
        },
        ja: {
          title: "アクセス | 瑞草駅1番出口徒歩1分 Elivingtel",
          description:
            "地下鉄2号線・瑞草駅1番出口より徒歩1分、3号線・教大駅から徒歩5分。ソウル特別市瑞草区盤浦大路30ギル12-3 2階。",
          keywords: ["ソウル 瑞草駅 アクセス", "瑞草駅 宿泊"],
        },
        zh: {
          title: "交通指南 | 瑞草站1号出口步行1分 Elivingtel",
          description:
            "地铁2号线瑞草站1号出口步行1分钟，3号线教大站步行5分钟。首尔特别市瑞草区盘浦大路30街12-3 2层。",
          keywords: ["首尔 瑞草站 交通", "首尔 江南 短租"],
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
