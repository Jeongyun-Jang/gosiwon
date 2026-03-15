import type { Metadata } from "next"
import { AboutContent } from "./about-content"

export const metadata: Metadata = {
  title: "서초역 고시원 Elivingtel 소개 | 강남 단기숙소 · 외국인 환영 리빙텔",
  description: "서초역, 교대역 인근 서초역 고시원 Elivingtel. 강남 단기숙소, 외국어 가능. 24시간 보안과 완벽한 소방시설, 다양한 편의시설을 갖춘 서초역 리빙텔.",
  keywords: ["서초역 고시원 소개", "서초역 리빙텔", "강남 고시원", "서초 단기 숙소", "서초역 외국인 숙소"],
}

export default function AboutPage() {
  return <AboutContent />
}
