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
            "서초역 고시원 Elivingtel 소개. 강남·서초 월세방과 장기 거주 공간, 외국인 환영 리빙텔. 영어·일본어·중국어 응대, 24시간 보안, 스프링클러·CCTV 완비.",
          keywords: [
            "서초역 고시원 소개",
            "서초역 리빙텔",
            "강남 고시원",
            "서초 월세방",
            "서초역 외국인 월세방",
          ],
        },
        en: {
          title: "About Elivingtel | Affordable Monthly Rooms near Seocho Station",
          description:
            "About Elivingtel — affordable private rooms for monthly rental and long-term residence near Seocho Station in Seoul. Foreign residents welcome. Multilingual staff, 24h security, sprinkler & CCTV.",
          keywords: [
            "Seoul monthly room rental",
            "Seoul monthly rental for foreigners",
            "Seoul long term stay",
            "Seocho Station monthly room",
            "Gangnam Seoul private room monthly",
            "affordable monthly room Gangnam",
          ],
        },
        ja: {
          title: "Elivingtel について | ソウル江南の月極個室・長期居住",
          description:
            "ソウル江南・瑞草駅近くの月極個室 Elivingtel のご紹介。長期居住の外国人歓迎。多言語スタッフ（英語・日本語・中国語・韓国語）、24時間セキュリティ、スプリンクラー・CCTV完備。",
          keywords: [
            "ソウル 江南 月極 個室",
            "ソウル 月極 アパート 外国人",
            "ソウル 長期 滞在",
            "瑞草駅 月極 個室",
            "江南 月極 個室",
          ],
        },
        zh: {
          title: "关于 Elivingtel | 首尔江南月租个人房间・长期居住",
          description:
            "首尔江南瑞草站附近月租个人房间 Elivingtel 介绍。长期居住，外国人欢迎。中文/英文/日文/韩文应对，24小时安保，配备喷淋系统与监控。",
          keywords: [
            "首尔 江南 月租 房间",
            "首尔 月租 公寓 外国人",
            "首尔 长期 居住",
            "江南 月租 公寓",
            "首爾 便宜 月租 房間",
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
