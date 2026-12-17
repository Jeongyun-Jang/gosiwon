import type { Metadata } from "next"
import ClientHome from "@/components/home/client-home"
import { buildFaqJsonLd } from "@/lib/faq-jsonld"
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
    title: "서초역 고시원 Elivingtel | 강남 월세방·외국인 환영 리빙텔",
    description:
      "서초역 도보 1분 Elivingtel. 강남 월세방과 장기 거주 공간, 영어·일본어·중국어 응대. 개인 샤워실·외창·24시간 CCTV.",
    image: "/images/og/og-image.png",
  },
  en: {
    title: "Elivingtel | Affordable Monthly Rooms in Gangnam Seoul",
    description:
      "Affordable private rooms for monthly rental and long-term residence, 1 minute from Seocho Station in Seoul. Foreign residents welcome. EN/JA/ZH/KO staff and a refundable KRW 10,000 key deposit.",
    image: "/images/og/og-image.png",
  },
  ja: {
    title: "Elivingtel | ソウル江南の月極個室・長期居住 外国人歓迎",
    description:
      "ソウル江南・瑞草駅徒歩1分の月極個室。長期居住の外国人歓迎、鍵保証金1万ウォンのみ。日本語スタッフ対応。高速ターミナル・芸術の殿堂も近く。",
    image: "/images/og/og-image.png",
  },
  zh: {
    title: "Elivingtel | 首尔江南月租个人房间・长期居住 外国人欢迎",
    description:
      "首尔江南瑞草站步行1分钟的月租个人房间。欢迎长期居住的外国人，仅需1万韩元钥匙押金。可用中文咨询，邻近高速巴士客运站与艺术殿堂。",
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
    "Elivingtel — monthly private rooms and long-term residence in Gangnam, Seoul. 1-min walk from Seocho Station (Line 2), 5-min walk from Gyodae Station (Line 3). Foreign residents welcome. Multilingual staff (English / Japanese / Chinese / Korean). Korean-style monthly residence (goshiwon / 고시원).",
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
    streetAddress: "12-3 Banpo-daero 30-gil, 3F (1552-15 Seocho-dong)",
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
  priceRange: "₩300,000–₩450,000 per month",
  currenciesAccepted: "KRW",
  paymentAccepted: ["Cash", "Credit Card"],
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
    { "@type": "LocationFeatureSpecification", name: "Monthly Rental Available", value: true },
    { "@type": "LocationFeatureSpecification", name: "Long-term Stay Available", value: true },
    { "@type": "LocationFeatureSpecification", name: "Foreigners Welcome (No Korean ID Required)", value: true },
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

const HOME_NAME: Record<Locale, string> = {
  ko: "홈",
  en: "Home",
  ja: "ホーム",
  zh: "首页",
}

export default function Home({ params }: { params: { locale: string } }) {
  const locale = (isLocale(params.locale) ? params.locale : DEFAULT_LOCALE) as Locale

  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: HOME_NAME[locale],
        item: `${SITE_URL}/${locale}`,
      },
    ],
  }

  return (
    <ClientHome
      structuredData={[
        structuredData,
        websiteData,
        breadcrumbData,
        buildFaqJsonLd(locale),
      ]}
    />
  )
}
