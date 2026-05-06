import type { Metadata } from "next"
import ClientHome from "@/components/home/client-home"
import {
  DEFAULT_LOCALE,
  OG_LOCALE,
  SITE_URL,
  buildLanguageAlternates,
  isLocale,
  localeCanonical,
  type Locale,
} from "@/lib/locale"

const PAGE_META: Record<Locale, { title: string; description: string; image: string }> = {
  ko: {
    title: "서초역 고시원 Elivingtel | 강남 단기숙소·외국인 환영 리빙텔",
    description:
      "서초역 도보 1분 Elivingtel. 강남 단기숙소, 영어·일본어·중국어 응대. 개인 샤워실·외창·24시간 CCTV. 1일 2~3만 원, 키 보증금 1만 원.",
    image: "/images/og/og-image.png",
  },
  en: {
    title: "Elivingtel | Seocho Station Goshiwon · Gangnam Short-Stay Seoul",
    description:
      "Seocho Station goshiwon — 1-min walk from Line 2 Seocho Stn. Affordable private rooms in Gangnam, Seoul. Multilingual staff (EN/JA/ZH/KO). KRW 20,000–30,000/day.",
    image: "/images/og/og-image.png",
  },
  ja: {
    title: "Elivingtel | 瑞草駅コシウォン・ソウル江南の短期滞在",
    description:
      "ソウル地下鉄2号線・瑞草駅徒歩1分のコシウォン。江南エリアの個室短期滞在。英語・日本語・中国語対応。1日2~3万ウォンから。",
    image: "/images/og/og-image.png",
  },
  zh: {
    title: "Elivingtel | 瑞草站考试院・首尔江南短租公寓",
    description:
      "首尔地铁2号线瑞草站步行1分钟。江南地区个人房间短租，工作人员可使用英语·日语·中文·韩语。每日2~3万韩元起。",
    image: "/images/og/og-image.png",
  },
}

export async function generateMetadata({
  params,
}: {
  params: { locale: string }
}): Promise<Metadata> {
  const locale = (isLocale(params.locale) ? params.locale : DEFAULT_LOCALE) as Locale
  const m = PAGE_META[locale]
  return {
    title: m.title,
    description: m.description,
    alternates: {
      canonical: localeCanonical(locale, "/"),
      languages: buildLanguageAlternates("/"),
    },
    openGraph: {
      title: m.title,
      description: m.description,
      url: localeCanonical(locale, "/"),
      images: [{ url: m.image, width: 1200, height: 630, alt: m.title }],
      locale: OG_LOCALE[locale],
      alternateLocale: Object.values(OG_LOCALE).filter((l) => l !== OG_LOCALE[locale]),
    },
    twitter: {
      card: "summary_large_image",
      title: m.title,
      description: m.description,
      images: [m.image],
    },
  }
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
    "Seocho Station Goshiwon Elivingtel — 1-min walk from Seocho Station (Line 2), 5-min walk from Gyodae Station (Line 3). Affordable private rooms in Gangnam, Seoul, with English / Japanese / Chinese / Korean support.",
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
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
  ],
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
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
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
