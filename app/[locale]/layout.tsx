import type { Metadata, Viewport } from "next"
import { notFound } from "next/navigation"
import { Inter } from "next/font/google"
import "../globals.css"
import { I18nProvider } from "@/components/i18n-provider"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FloatingContactButton } from "@/components/floating-contact-button"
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

const inter = Inter({ subsets: ["latin"] })

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }))
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1E3A8A",
}

const META: Record<Locale, { title: string; description: string }> = {
  ko: {
    title: "서초역 고시원 Elivingtel | 강남 월세방·외국인 환영 리빙텔",
    description:
      "서초역 도보 1분 Elivingtel. 강남 월세방·장기 거주 공간·외국인 환영 리빙텔. 영어·일본어·중국어 응대. 개인 샤워실·외창·24시간 보안.",
  },
  en: {
    title: "Elivingtel | Affordable Monthly Rooms in Gangnam Seoul",
    description:
      "Affordable private rooms for monthly rental and long-term residence — 1 minute from Seocho Station and 5 minutes from Gyodae Station. Foreign residents welcome. EN / JA / ZH / KO staff. Near Express Bus Terminal & Seoul Arts Center.",
  },
  ja: {
    title: "Elivingtel | ソウル江南の月極個室・長期居住 外国人歓迎",
    description:
      "ソウル江南・瑞草駅徒歩1分の月極個室。長期居住の外国人歓迎。日本語スタッフ対応。明洞より静かな江南エリア、高速ターミナル・芸術の殿堂も近く。",
  },
  zh: {
    title: "Elivingtel | 首尔江南月租个人房间・长期居住 外国人欢迎",
    description:
      "首尔江南瑞草站步行1分钟的月租个人房间。欢迎长期居住的外国人。可用中文咨询，邻近高速巴士客运站与艺术殿堂。简体/繁体中文 OK。",
  },
}

const KEYWORDS_BY_LOCALE: Record<Locale, string[]> = {
  ko: [
    "서초역 고시원",
    "서초역 리빙텔",
    "강남 고시원",
    "서초 월세방",
    "서울 저렴한 월세방",
    "서초역 원룸텔",
    "서초역 외국인 월세방",
    "강남 월세방",
    "강남 장기 거주",
    "고속터미널 근처 고시원",
    "예술의전당 근처 월세방",
    "교대역 고시원",
    "강남 어학연수 거주 공간",
    "서초역 월세방",
  ],
  en: [
    "Seoul monthly room rental",
    "Gangnam monthly room",
    "Seoul long term residence",
    "Seocho Station monthly room",
    "Seoul private room monthly rental",
    "Gangnam monthly residence",
    "Seoul goshiwon monthly room",
    "Seoul working holiday housing",
    "Seoul exchange student housing Gangnam",
    "Express Bus Terminal monthly room",
  ],
  ja: [
    "ソウル 江南 月極 個室",
    "ソウル 月極 外国人",
    "ソウル 長期 居住",
    "ソウル 1ヶ月 個室",
    "江南 月極 個室",
    "瑞草駅 月極 個室",
    "韓国 ワーホリ 住居 ソウル",
    "韓国 語学留学 住居 江南",
    "高速ターミナル 近く 月極 個室",
    "芸術の殿堂 近く 月極 個室",
    "ソウル ノマド 月極 個室",
  ],
  zh: [
    "首尔 江南 月租 房间",
    "首尔 月租 外国人",
    "首尔 长期 居住",
    "首尔 一个月 房间",
    "江南 月租 公寓",
    "江南 月租 房间",
    "瑞草站 月租 个人房间",
    "首尔 学生 月租 江南",
    "韩国 留学 居住 江南",
    "韩国 工作假期 居住 首尔",
    "首尔 医美 整形 长期居住",
    "江南 整形 术后 长期居住",
    "首尔地铁2号线 月租房间",
    "高速巴士客运站 附近 月租房间",
    "艺术殿堂 附近 月租房间",
    "首爾 便宜 月租 房間",
    "首爾 長期 居住",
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
          alt: "Elivingtel — Affordable monthly rooms near Seocho Station",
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
    icons: {
      icon: "/images/logo/favicon.png",
      shortcut: "/images/logo/favicon.png",
      apple: "/images/logo/favicon.png",
    },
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
