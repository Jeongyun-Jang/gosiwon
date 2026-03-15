import type { Metadata } from "next"
import ClientHome from "@/components/home/client-home"



export const metadata: Metadata = {
  title: "서초역 고시원 Elivingtel | 강남 단기숙소 · 외국인 환영 리빙텔",
  description: "서초역 1분 거리 Elivingtel. 강남·서초 단기숙소, 외국어 가능. 깔끔한 개인실, 조용한 주거환경, 법원·교대역 인접.",
  keywords: ["서초역 고시원", "서초역 리빙텔", "강남 고시원", "서초 단기 숙소", "서초역 원룸텔", "서초역 외국인 숙소", "서초역 단기임대", "강남 단기 숙박", "서초 법원 근처 숙소", "서초역 남성 전용 고시원"],
  openGraph: {
    title: "서초역 고시원 Elivingtel | 강남 단기숙소 · 외국인 환영 리빙텔",
    description: "서초역 1분 거리 Elivingtel. 강남·서초 단기숙소, 외국어 가능. 깔끔한 개인실, 조용한 주거환경, 법원·교대역 인접.",
    images: ["/images/main-1.jpg"],
  },
}

const structuredData = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  name: "서초역 Elivingtel",
  description: "서초역 도보 1분 거리에 위치한 풀옵션 고시텔입니다.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "서초동 1552-15",
    addressLocality: "서초구",
    addressRegion: "서울",
    addressCountry: "KR",
    postalCode: "06647",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "37.4915512",
    longitude: "127.0093989",
  },
  telephone: "0507-1234-5678",
  priceRange: "$$",
  amenityFeature: [
    {
      "@type": "LocationFeatureSpecification",
      name: "무료 Wi-Fi",
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "공용 주방 (밥,김치,라면 무료)",
    },
  ],
}

export default function Home() {
  return <ClientHome structuredData={structuredData} />;
}
