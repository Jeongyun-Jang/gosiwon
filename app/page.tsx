import type { Metadata } from "next"
import ClientHome from "@/components/home/client-home"

const SITE_URL = "https://elivingtel.com"

export const metadata: Metadata = {
  title:
    "서초역 고시원 Elivingtel | Seocho Goshiwon · Gangnam Short-Stay (English / 日本語 / 中文)",
  description:
    "서초역 도보 1분 Elivingtel. 강남 단기숙소·외국인 환영 리빙텔, 영어·일본어·중국어 응대. Seocho Station goshiwon, 1-min walk from Line 2 Seocho Stn. Affordable private rooms in Gangnam, Seoul, with multilingual staff. ソウル江南の短期滞在・首尔江南短租房间.",
  keywords: [
    "서초역 고시원",
    "서초역 리빙텔",
    "강남 고시원",
    "서초 단기 숙소",
    "서초역 원룸텔",
    "서초역 외국인 숙소",
    "서초역 단기임대",
    "강남 단기 숙박",
    "서초 법원 근처 숙소",
    "서초역 남성 전용 고시원",
    "Seocho Station goshiwon",
    "Seocho goshiwon",
    "Seocho-gu accommodation",
    "Gangnam short term stay",
    "cheap stay Seoul",
    "Seoul monthly rent",
    "Seoul accommodation for foreigners",
    "ソウル コシウォン",
    "ソウル 短期 滞在",
    "江南 短期 宿泊",
    "瑞草駅 宿泊",
    "首尔 短租 公寓",
    "江南 月租",
    "首尔 长租 房间",
  ],
  alternates: {
    canonical: "/",
    languages: {
      ko: "/",
      en: "/",
      ja: "/",
      "zh-CN": "/",
      "x-default": "/",
    },
  },
  openGraph: {
    title:
      "서초역 고시원 Elivingtel | Seocho Goshiwon · Gangnam Short-Stay",
    description:
      "서초역 1분 거리 Elivingtel. 강남 단기숙소, 외국어 가능 (EN / JA / ZH). Affordable private rooms in Gangnam, Seoul.",
    url: SITE_URL,
    images: [
      {
        url: "/images/main/main-01.png",
        width: 1200,
        height: 630,
        alt: "Elivingtel - 서초역 고시원 / Seocho Station Goshiwon, Gangnam, Seoul",
      },
    ],
    locale: "ko_KR",
    alternateLocale: ["en_US", "ja_JP", "zh_CN"],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "서초역 고시원 Elivingtel | Seocho Goshiwon · Gangnam Short-Stay",
    description:
      "서초역 1분 거리. 강남 단기숙소, 영어·일본어·중국어 응대.",
    images: ["/images/main/main-01.png"],
  },
}

const structuredData = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  "@id": `${SITE_URL}/#lodging`,
  name: "Elivingtel (서초역 고시원)",
  alternateName: [
    "E Livingtel",
    "서초역 리빙텔",
    "Seocho Station Goshiwon",
    "ソウル瑞草コシウォン",
    "首尔瑞草考试院",
  ],
  description:
    "Seocho Station Goshiwon Elivingtel — 1-min walk from Seocho Station (Line 2), 5-min walk from Gyodae Station (Line 3). Affordable private rooms in Gangnam, Seoul, with English / Japanese / Chinese / Korean support. 서초역 도보 1분, 강남·서초 단기숙소·외국인 환영 리빙텔.",
  url: SITE_URL,
  image: [
    `${SITE_URL}/images/main/main-01.png`,
    `${SITE_URL}/images/main/main-02.png`,
    `${SITE_URL}/images/main/main-03.png`,
  ],
  logo: `${SITE_URL}/images/logo/icon-kakao.png`,
  inLanguage: ["ko", "en", "ja", "zh"],
  knowsLanguage: ["ko", "en", "ja", "zh"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "12-3 Banpo-daero 30-gil, 2F (1552-15 Seocho-dong)",
    addressLocality: "Seocho-gu",
    addressRegion: "Seoul",
    addressCountry: "KR",
    postalCode: "06647",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 37.4915512,
    longitude: 127.0093989,
  },
  telephone: "+82-10-3204-4961",
  email: "webmaster@elivingtel.co.kr",
  priceRange: "₩₩",
  currenciesAccepted: "KRW",
  paymentAccepted: ["Cash", "Credit Card"],
  checkinTime: "14:00",
  checkoutTime: "11:00",
  numberOfRooms: 60,
  petsAllowed: false,
  smokingAllowed: false,
  starRating: { "@type": "Rating", ratingValue: "4" },
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Free Wi-Fi", value: true },
    { "@type": "LocationFeatureSpecification", name: "Shared Kitchen (Rice, Kimchi, Ramen, Coffee)", value: true },
    { "@type": "LocationFeatureSpecification", name: "Laundry (Washer & Dryer)", value: true },
    { "@type": "LocationFeatureSpecification", name: "Air Conditioning / Heating", value: true },
    { "@type": "LocationFeatureSpecification", name: "24h CCTV", value: true },
    { "@type": "LocationFeatureSpecification", name: "Digital Door Lock", value: true },
    { "@type": "LocationFeatureSpecification", name: "Multilingual Staff (EN/JA/ZH/KO)", value: true },
    { "@type": "LocationFeatureSpecification", name: "Sprinkler & Fire Detector", value: true },
  ],
  hasMap:
    "https://map.kakao.com/?q=%EC%84%9C%EC%B4%88%EB%8F%99%201552-15",
  publicAccess: true,
  areaServed: { "@type": "City", name: "Seoul" },
  potentialAction: {
    "@type": "ReserveAction",
    target: `${SITE_URL}/contact`,
  },
}

const websiteData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: "Elivingtel",
  inLanguage: ["ko", "en", "ja", "zh"],
  publisher: { "@id": `${SITE_URL}/#lodging` },
}

const breadcrumbData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: SITE_URL,
    },
  ],
}

const faqData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Can foreigners stay at Elivingtel? / 외국인 이용이 가능한가요?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. English, Japanese, and Chinese are supported. 네, 영어·일본어·중국어 응대가 가능합니다.",
      },
    },
    {
      "@type": "Question",
      name: "Is short-term stay available? / 단기 이용이 가능한가요?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Daily rate is KRW 20,000–30,000 depending on room type. 1일 기준 2~3만원입니다.",
      },
    },
    {
      "@type": "Question",
      name: "Is a deposit required? / 보증금이 필요한가요?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Only a refundable key deposit of KRW 10,000 in cash. 키 보증금 1만 원만 받으며 퇴실 시 환불됩니다.",
      },
    },
  ],
}

export default function Home() {
  return (
    <ClientHome
      structuredData={[structuredData, websiteData, breadcrumbData, faqData]}
    />
  )
}
