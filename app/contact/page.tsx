import type { Metadata } from "next"
import { ContactContent } from "./contact-content"

export const metadata: Metadata = {
  title:
    "서초역 고시원 Elivingtel 상담문의 | Contact · KakaoTalk · Phone (EN/JA/ZH/KO)",
  description:
    "서초역 고시원 Elivingtel 상담문의. 전화 010-3204-4961 또는 카카오톡 채널 (lovebicycle)로 문의하세요. Contact Seocho Station goshiwon Elivingtel by phone or KakaoTalk. English / Japanese / Chinese / Korean inquiries welcome. お問い合わせ / 联系我们.",
  keywords: [
    "서초역 고시원 상담문의",
    "서초역 리빙텔 문의",
    "강남 고시원 예약",
    "서초 단기 숙소 문의",
    "서초역 외국인 숙소 문의",
    "Seocho goshiwon contact",
    "Seoul accommodation inquiry",
    "Gangnam short stay booking",
    "Seoul KakaoTalk accommodation",
    "ソウル コシウォン 問い合わせ",
    "首尔 考试院 咨询",
  ],
  alternates: {
    canonical: "/contact",
    languages: {
      ko: "/contact",
      en: "/contact",
      ja: "/contact",
      "zh-CN": "/contact",
      "x-default": "/contact",
    },
  },
  openGraph: {
    title: "Contact | 서초역 고시원 Elivingtel 상담문의",
    description:
      "Phone 010-3204-4961 or KakaoTalk @lovebicycle. Multilingual inquiries (EN / JA / ZH / KO).",
    url: "/contact",
    images: ["/images/main/main-05.png"],
    locale: "ko_KR",
    alternateLocale: ["en_US", "ja_JP", "zh_CN"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact | Elivingtel Seocho Goshiwon",
    description: "Phone or KakaoTalk inquiries — EN / JA / ZH / KO welcome.",
    images: ["/images/main/main-05.png"],
  },
}

export default function ContactPage() {
  return <ContactContent />
}
