import type { Metadata } from "next"
import { ContactContent } from "./contact-content"
import { buildPageMetadata } from "@/lib/page-metadata"
import { buildBreadcrumbJsonLd } from "@/lib/breadcrumb"
import { DEFAULT_LOCALE, isLocale, type Locale } from "@/lib/locale"
import { StructuredData } from "@/components/structured-data"

const BREADCRUMB: Record<Locale, string> = {
  ko: "상담문의",
  en: "Contact",
  ja: "お問い合わせ",
  zh: "联系我们",
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string }
}): Promise<Metadata> {
  return buildPageMetadata(
    {
      path: "/contact",
      image: "/images/main/main-05.png",
      byLocale: {
        ko: {
          title: "상담문의 | 전화·카카오톡 Elivingtel",
          description:
            "서초역 고시원 Elivingtel 상담문의. 전화 010-3204-4961 또는 카카오톡 lovebicycle. 영어·일본어·중국어·한국어 응대.",
          keywords: ["서초역 고시원 상담문의", "서초역 리빙텔 문의", "강남 고시원 예약"],
        },
        en: {
          title: "Contact | Elivingtel Seocho Goshiwon (EN/JA/ZH/KO)",
          description:
            "Contact Seocho Station goshiwon Elivingtel by phone +82-10-3204-4961 or KakaoTalk @lovebicycle. English / Japanese / Chinese / Korean inquiries welcome.",
          keywords: ["Seocho goshiwon contact", "Seoul accommodation inquiry", "Gangnam short stay booking"],
        },
        ja: {
          title: "お問い合わせ | 瑞草駅コシウォン Elivingtel",
          description:
            "瑞草駅コシウォン Elivingtel へのお問い合わせ。電話 +82-10-3204-4961、またはカカオトーク lovebicycle。日本語対応可。",
          keywords: ["ソウル コシウォン 問い合わせ", "瑞草駅 予約"],
        },
        zh: {
          title: "联系我们 | 瑞草站考试院 Elivingtel",
          description:
            "瑞草站考试院 Elivingtel 咨询。电话 +82-10-3204-4961，或 KakaoTalk lovebicycle。可使用中文咨询。",
          keywords: ["首尔 考试院 咨询", "瑞草站 预约"],
        },
      },
    },
    params.locale
  )
}

export default function ContactPage({ params }: { params: { locale: string } }) {
  const locale = (isLocale(params.locale) ? params.locale : DEFAULT_LOCALE) as Locale
  return (
    <>
      <StructuredData data={buildBreadcrumbJsonLd(locale, "/contact", BREADCRUMB)} />
      <ContactContent />
    </>
  )
}
