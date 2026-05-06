import type { Metadata } from "next"
import { notFound } from "next/navigation"
import dynamic from "next/dynamic"
import { Inter } from "next/font/google"
import "../globals.css"
import { I18nProvider } from "@/components/i18n-provider"
import {
  DEFAULT_LOCALE,
  HREFLANG,
  LOCALES,
  OG_LOCALE,
  SITE_URL,
  buildLanguageAlternates,
  isLocale,
  localeCanonical,
  type Locale,
} from "@/lib/locale"

const Header = dynamic(() => import("@/components/header").then((mod) => mod.Header), { ssr: false })
const Footer = dynamic(() => import("@/components/footer").then((mod) => mod.Footer), { ssr: false })
const FloatingContactButton = dynamic(
  () => import("@/components/floating-contact-button").then((mod) => mod.FloatingContactButton),
  { ssr: false }
)

const inter = Inter({ subsets: ["latin"] })

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }))
}

const META: Record<Locale, { title: string; description: string }> = {
  ko: {
    title: "서초역 고시원 Elivingtel | 강남 단기숙소·외국인 환영 리빙텔",
    description:
      "서초역 도보 1분 Elivingtel. 강남 단기숙소·외국인 환영 리빙텔. 영어·일본어·중국어 응대. 개인 샤워실·외창·24시간 보안.",
  },
  en: {
    title: "Elivingtel | Seocho Station Goshiwon · Gangnam Short-Stay Seoul",
    description:
      "Seocho Station goshiwon — 1-min walk from Line 2 Seocho Stn, 5-min from Gyodae Stn (Line 3). Affordable private rooms in Gangnam, Seoul. Multilingual staff: EN / JA / ZH / KO.",
  },
  ja: {
    title: "Elivingtel | 瑞草駅コシウォン・ソウル江南の短期滞在",
    description:
      "ソウル地下鉄2号線・瑞草駅徒歩1分のコシウォン。江南エリアの個室短期滞在、英語・日本語・中国語対応スタッフ常駐。",
  },
  zh: {
    title: "Elivingtel | 瑞草站考试院・首尔江南短租公寓",
    description:
      "首尔地铁2号线瑞草站步行1分钟。江南地区个人房间短租公寓，工作人员可使用英语·日语·中文·韩语。",
  },
}

const KEYWORDS_BY_LOCALE: Record<Locale, string[]> = {
  ko: [
    "서초역 고시원",
    "서초역 리빙텔",
    "강남 고시원",
    "서초 단기 숙소",
    "서초역 원룸텔",
    "서초역 외국인 숙소",
    "강남 단기 숙박",
  ],
  en: [
    "Seocho goshiwon",
    "Seocho Station accommodation",
    "Gangnam short term stay Seoul",
    "Seoul monthly rent foreigners",
    "Seoul cheap accommodation",
    "Seocho-gu housing",
  ],
  ja: [
    "ソウル コシウォン",
    "ソウル 短期 滞在",
    "瑞草駅 宿泊",
    "江南 短期 宿泊",
    "ソウル 月極 個室",
  ],
  zh: [
    "首尔 短租 公寓",
    "江南 月租 房间",
    "瑞草 考试院",
    "首尔 长租 房间",
    "韩国首尔 短租",
  ],
}

type LocaleParams = { params: { locale: string } }

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const locale = (isLocale(params.locale) ? params.locale : DEFAULT_LOCALE) as Locale
  const m = META[locale]
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: m.title, template: "%s | Elivingtel" },
    description: m.description,
    keywords: KEYWORDS_BY_LOCALE[locale],
    alternates: {
      canonical: localeCanonical(locale, "/"),
      languages: buildLanguageAlternates("/"),
    },
    openGraph: {
      type: "website",
      url: localeCanonical(locale, "/"),
      siteName: "Elivingtel",
      title: m.title,
      description: m.description,
      locale: OG_LOCALE[locale],
      alternateLocale: Object.values(OG_LOCALE).filter((l) => l !== OG_LOCALE[locale]),
      images: [
        {
          url: "/images/og/og-image.png",
          width: 1200,
          height: 630,
          alt: "Elivingtel — Seocho Station Goshiwon, Gangnam, Seoul",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: m.title,
      description: m.description,
      images: ["/images/og/og-image.png"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    formatDetection: { telephone: true, address: true, email: true },
  }
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { locale: string }
}) {
  if (!isLocale(params.locale)) notFound()
  const locale = params.locale as Locale

  return (
    <html lang={HREFLANG[locale]}>
      <body className={inter.className}>
        <I18nProvider locale={locale}>
          <Header />
          <main className="min-h-screen bg-white">{children}</main>
          <Footer />
          <FloatingContactButton />
        </I18nProvider>
      </body>
    </html>
  )
}
