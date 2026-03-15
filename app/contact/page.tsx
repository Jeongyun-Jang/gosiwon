import type { Metadata } from "next"
import { ContactContent } from "./contact-content"

export const metadata: Metadata = {
  title: "서초역 고시원 Elivingtel 상담문의 | 강남 단기숙소 · 외국인 환영 리빙텔",
  description: "서초역 고시원 Elivingtel 상담문의. 강남 단기숙소, 외국어 가능. 전화 또는 카카오톡 채널을 통해 문의하실 수 있습니다.",
  keywords: ["서초역 고시원 상담문의", "서초역 리빙텔", "강남 고시원", "서초 단기 숙소", "서초역 외국인 숙소"],
}

export default function ContactPage() {
  return <ContactContent />
}
