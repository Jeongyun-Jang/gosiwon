import type { Metadata } from "next"
import { CommonFacilitiesContent } from "./common-facilities-content"

export const metadata: Metadata = {
  title: "서초역 고시원 Elivingtel 공용시설 | 강남 단기숙소 · 외국인 환영 리빙텔",
  description: "서초역 고시원 Elivingtel 다양한 공용시설 확인. 강남 단기숙소, 외국어 가능. 무료 Wi-Fi, 주방, 피트니스 등 편리한 시설 제공.",
  keywords: ["서초역 고시원 공용시설", "서초역 리빙텔", "강남 고시원", "서초 단기 숙소", "서초역 외국인 숙소"],
}

export default function CommonFacilitiesPage() {
  return <CommonFacilitiesContent />
}
