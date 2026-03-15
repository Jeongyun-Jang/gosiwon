import type { Metadata } from "next"
import { FacilitiesContent } from "./facilities-content"

export const metadata: Metadata = {
  title: "서초역 고시원 Elivingtel 시설안내 | 강남 단기숙소 · 외국인 환영 리빙텔",
  description: "서초역 고시원 Elivingtel 다양한 객실 타입 확인. 강남 단기숙소, 외국어 가능. 스탠다드, 디럭스, 스위트 등 다양한 옵션 제공.",
  keywords: ["서초역 고시원 시설", "서초역 리빙텔", "강남 고시원", "서초 단기 숙소", "서초역 원룸텔"],
}

export default function FacilitiesPage() {
  return <FacilitiesContent />
}
