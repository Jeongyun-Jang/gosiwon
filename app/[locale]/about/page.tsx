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
          title: "Elivingtel 소개 | 서초역 고시원·강남 단기숙소",
          description:
            "서초역 고시원 Elivingtel 소개. 강남·서초 단기숙소·외국인 환영 리빙텔. 영어·일본어·중국어 응대, 24시간 보안, 스프링클러·CCTV 완비.",
          keywords: [
            "서초역 고시원 소개",
            "서초역 리빙텔",
            "강남 고시원",
            "서초 단기 숙소",
            "서초역 외국인 숙소",
          ],
        },
        en: {
          title: "About Elivingtel | Cheap Gangnam Seoul Accommodation near Seocho Stn",
          description:
            "About Elivingtel — affordable accommodation in Gangnam, Seoul, near Seocho Station (Line 2). Private rooms for monthly rental & long-term stay, foreigners welcome. Multilingual staff (EN/JA/ZH/KO), 24h security, sprinkler & CCTV.",
          keywords: [
            "cheap accommodation Seoul",
            "Seoul monthly rental for foreigners",
            "Seoul long term stay",
            "Seocho Station accommodation",
            "Gangnam Seoul private room monthly",
            "affordable accommodation Gangnam",
          ],
        },
        ja: {
          title: "Elivingtel について | ソウル江南の安い宿・月極/長期滞在",
          description:
            "ソウル江南・瑞草駅近くの安い宿 Elivingtel のご紹介。月極アパート・長期滞在の外国人歓迎。多言語スタッフ（英語・日本語・中国語・韓国語）、24時間セキュリティ、スプリンクラー・CCTV完備。",
          keywords: [
            "ソウル 安い 宿 江南",
            "ソウル 月極 アパート 外国人",
            "ソウル 長期 滞在",
            "瑞草駅 宿泊 個室",
            "江南 短期 滞在 安い",
          ],
        },
        zh: {
          title: "关于 Elivingtel | 首尔江南便宜住宿・月租/长期住宿",
          description:
            "首尔江南瑞草站附近便宜住宿 Elivingtel 介绍。月租公寓·长期住宿，外国人欢迎。中文/英文/日文/韩文应对，24小时安保，配备喷淋系统与监控。",
          keywords: [
            "首尔 便宜 住宿",
            "首尔 月租 公寓 外国人",
            "首尔 长期 住宿",
            "江南 月租 公寓",
            "首爾 便宜 住宿",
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
