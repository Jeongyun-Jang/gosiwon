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
          title: "Contact & Booking | Cheap Seoul Gangnam Accommodation (EN/JA/ZH/KO)",
          description:
            "Book your monthly or long-term stay at our Gangnam Seoul accommodation near Seocho Station. Phone +82-10-3204-4961 or KakaoTalk @lovebicycle. English / Japanese / Chinese / Korean inquiries welcome.",
          keywords: [
            "Seoul accommodation inquiry",
            "Seoul monthly rental booking",
            "Gangnam Seoul long stay reservation",
            "book cheap Seoul accommodation",
            "Seoul foreigner accommodation contact",
          ],
        },
        ja: {
          title: "お問い合わせ・予約 | ソウル江南の安い宿 Elivingtel（日本語OK）",
          description:
            "ソウル江南・瑞草駅近くの安い宿 Elivingtel の月極/長期滞在の予約・お問い合わせ。電話 +82-10-3204-4961、またはカカオトーク lovebicycle。日本語対応可。",
          keywords: [
            "ソウル 宿 問い合わせ 日本語",
            "ソウル 月極 予約",
            "江南 長期 滞在 予約",
            "ソウル 安い 宿 予約",
            "ソウル 外国人 宿 連絡",
          ],
        },
        zh: {
          title: "联系我们・预订 | 首尔江南便宜住宿 Elivingtel（中文OK）",
          description:
            "首尔江南瑞草站附近便宜住宿 Elivingtel 月租/长期住宿咨询与预订。电话 +82-10-3204-4961，或 KakaoTalk lovebicycle。可使用中文咨询。",
          keywords: [
            "首尔 住宿 中文 咨询",
            "首尔 月租 公寓 预订",
            "江南 长期 住宿 预订",
            "首尔 便宜 住宿 预订",
            "首尔 外国人 住宿 联系",
          ],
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
