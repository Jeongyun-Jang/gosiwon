import type { Metadata } from "next"
import { AboutContent } from "./about-content"
import { buildPageMetadata } from "@/lib/page-metadata"
import { buildBreadcrumbJsonLd } from "@/lib/breadcrumb"
import { DEFAULT_LOCALE, isLocale, type Locale } from "@/lib/locale"
import { StructuredData } from "@/components/structured-data"

const BREADCRUMB: Record<Locale, string> = {
  ko: "소개",
  en: "About",
  ja: "施設について",
  zh: "关于",
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string }
}): Promise<Metadata> {
  return buildPageMetadata(
    {
      path: "/about",
      image: "/images/main/main-02.png",
      byLocale: {
        ko: {
          title: "Elivingtel 소개 | 서초역 고시원·강남 월세방",
          description:
            "서초역 고시원 Elivingtel 소개. 백석대학교 방배캠퍼스(서울캠퍼스)·백석예술대학교 통학에 편리한 서초·강남 월세방과 장기 거주 공간.",
          keywords: [
            "서초역 고시원 소개",
            "서초역 리빙텔",
            "강남 고시원",
            "서초 월세방",
            "서초역 외국인 월세방",
            "백석대학교 방배캠퍼스 고시원",
            "백석대학교 서울캠퍼스 월세방",
            "백석예술대학교 근처 자취방",
          ],
        },
        en: {
          title: "About Elivingtel | Affordable Monthly Rooms near Seocho Station",
          description:
            "About Elivingtel — monthly rooms near Seocho Station with convenient access to Baekseok University Bangbae Campus (Seoul Campus) and Baekseok Arts University.",
          keywords: [
            "Seoul monthly room rental",
            "Seoul monthly rental for foreigners",
            "Seoul long term stay",
            "Seocho Station monthly room",
            "Gangnam Seoul private room monthly",
            "affordable monthly room Gangnam",
            "rooms near Baekseok University Bangbae Campus",
            "Baekseok University Seoul Campus housing",
            "monthly rooms near Baekseok Arts University",
          ],
        },
        ja: {
          title: "Elivingtel について | ソウル江南の月極個室・長期居住",
          description:
            "ソウル江南・瑞草駅近くの月極個室 Elivingtel。白石大学 方背キャンパス（ソウルキャンパス）・白石芸術大学への通学にも便利です。",
          keywords: [
            "ソウル 江南 月極 個室",
            "ソウル 月極 アパート 外国人",
            "ソウル 長期 滞在",
            "瑞草駅 月極 個室",
            "江南 月極 個室",
            "白石大学 方背キャンパス 月極 個室",
            "白石大学 ソウルキャンパス 住居",
            "白石芸術大学 近く 月極 個室",
          ],
        },
        zh: {
          title: "关于 Elivingtel | 首尔江南月租个人房间・长期居住",
          description:
            "Elivingtel 位于首尔瑞草站附近，前往白石大学方背校区（首尔校区）和白石艺术大学交通便利，提供月租房间与长期住宿。",
          keywords: [
            "首尔 江南 月租 房间",
            "首尔 月租 公寓 外国人",
            "首尔 长期 居住",
            "江南 月租 公寓",
            "首爾 便宜 月租 房間",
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

export default function AboutPage({ params }: { params: { locale: string } }) {
  const locale = (isLocale(params.locale) ? params.locale : DEFAULT_LOCALE) as Locale
  return (
    <>
      <StructuredData data={buildBreadcrumbJsonLd(locale, "/about", BREADCRUMB)} />
      <AboutContent />
    </>
  )
}
