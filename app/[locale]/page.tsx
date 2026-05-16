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
    title: "Elivingtel | Cheap Seoul Accommodation in Gangnam · Monthly & Long-Term Stay",
    description:
      "Cheap accommodation in Gangnam, Seoul — 1-min walk from Seocho Stn (Line 2). Private rooms for monthly rental & long-term stay, foreigners welcome. KRW 20,000–30,000/day, daily / weekly / monthly. Refundable KRW 10,000 key deposit only. EN/JA/ZH/KO staff. Great for digital nomads, exchange students, working holiday, plastic-surgery recovery & long-stay travelers.",
    image: "/images/og/og-image.png",
  },
  ja: {
    title: "Elivingtel | 江南の安い宿・ソウル月極&長期滞在 外国人歓迎",
    description:
      "ソウル江南・瑞草駅徒歩1分の安い宿(個室)。月極アパート・長期滞在の外国人歓迎、1日2~3万ウォンから、1日/週/月単位OK。鍵保証金1万ウォンのみ。日本語スタッフ対応。ワーホリ・語学留学・美容整形の術後アフター長期滞在に最適。高速ターミナル・芸術の殿堂も近く。",
    image: "/images/og/og-image.png",
  },
  zh: {
    title: "Elivingtel | 首尔江南便宜住宿・月租&长期住宿 外国人欢迎",
    description:
      "首尔江南瑞草站步行1分钟便宜住宿(个人房间)。月租公寓·长期住宿，外国人欢迎，每日2~3万韩元起，日/周/月租自由选择。仅需1万韩元钥匙押金。中文应对。适合留学、工作假期、整形手术术后长期恢复、医美长住。邻近高速巴士客运站与艺术殿堂。",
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
    "Elivingtel — affordable accommodation in Gangnam, Seoul. 1-min walk from Seocho Station (Line 2), 5-min walk from Gyodae Station (Line 3). Private rooms for monthly rental and long-term stay, foreigners welcome. Multilingual staff (English / Japanese / Chinese / Korean). Korean-style monthly stay (goshiwon / 고시원).",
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
    { "@type": "LocationFeatureSpecification", name: "Monthly Rental Available", value: true },
    { "@type": "LocationFeatureSpecification", name: "Long-term Stay Available", value: true },
    { "@type": "LocationFeatureSpecification", name: "Foreigners Welcome (No Korean ID Required)", value: true },
    { "@type": "LocationFeatureSpecification", name: "Daily / Weekly / Monthly Stay", value: true },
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
      name: "Is monthly rental or long-term stay available? / 월세·장기 체류가 가능한가요?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. We accept daily, weekly, and monthly stays — popular with digital nomads, exchange students, working-holiday travelers, and long-stay visitors. 일/주/월 단위 모두 가능하며 디지털 노마드, 어학연수, 워킹홀리데이, 장기 체류 손님들이 많이 이용합니다.",
      },
    },
    {
      "@type": "Question",
      name: "Do you accept foreigners without a Korean ID? / 한국 신분증이 없어도 외국인이 이용할 수 있나요?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. A passport is enough — no Korean ID, ARC, or long contract required. English / Japanese / Chinese / Korean staff available. 여권만 있으면 됩니다. 외국인 등록증이나 장기 계약 없이도 이용 가능하며 영어·일본어·중국어 응대가 가능합니다.",
      },
    },
    {
      "@type": "Question",
      name: "Is this suitable for plastic surgery recovery stays? / 美容整形の術後・長期滞在に向いていますか? / 适合整形手术术后长期住宿吗?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Many guests use Elivingtel for post-op recovery stays from Gangnam plastic-surgery clinics — quiet private rooms, central AC/heating, daily/weekly/monthly options, and easy taxi access to major clinics. はい、江南の美容整形クリニック後のアフターケア長期滞在にも多くご利用いただいています。是的，许多客人在江南整形手术术后选择本店长期恢复，安静的个人房间、中央空调、可日/周/月租，前往主要医美诊所交通便利。",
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
