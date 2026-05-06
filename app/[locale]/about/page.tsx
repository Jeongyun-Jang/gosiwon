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
          title: "About Elivingtel | Seocho Goshiwon, Gangnam Seoul",
          description:
            "About Seocho Station goshiwon Elivingtel — affordable private rooms in Gangnam, Seoul, with multilingual staff (EN / JA / ZH / KO), 24h security, sprinkler & CCTV.",
          keywords: [
            "Seocho goshiwon about",
            "Seocho Station accommodation",
            "Gangnam short term stay Seoul",
            "Seoul accommodation for foreigners",
          ],
        },
        ja: {
          title: "Elivingtel について | 瑞草駅コシウォン・江南短期滞在",
          description:
            "ソウル江南の瑞草駅コシウォン Elivingtel のご紹介。多言語対応スタッフ（英語・日本語・中国語・韓国語）、24時間セキュリティ、スプリンクラー・CCTV完備。",
          keywords: [
            "ソウル コシウォン 紹介",
            "瑞草駅 宿泊",
            "江南 短期 滞在",
          ],
        },
        zh: {
          title: "关于 Elivingtel | 瑞草站考试院・首尔江南短租",
          description:
            "首尔江南瑞草站考试院 Elivingtel 介绍。工作人员可使用英语·日语·中文·韩语，24小时安保，配备喷淋系统与监控。",
          keywords: [
            "首尔 考试院 介绍",
            "瑞草 考试院",
            "江南 月租 房间",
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
