import type { Metadata } from "next"
import { LocationContent } from "./location-content"

export const metadata: Metadata = {
  title: "서초역 고시원 Elivingtel 오시는길 | 강남 단기숙소 · 외국인 환영 리빙텔",
  description: "서초역 고시원 Elivingtel 오시는 길 안내. 강남 단기숙소, 외국인어 가능. 대중교통 이용 방법과 주변 시설 정보를 확인하세요.",
  keywords: ["서초역 고시원 위치", "서초역 리빙텔", "강남 고시원", "서초 단기 숙소", "서초역 외국인 숙소"],
}

export default function LocationPage() {
  return <LocationContent />
}
