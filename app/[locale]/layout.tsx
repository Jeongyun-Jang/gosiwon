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
    title: "서초역 고시원 Elivingtel | 강남 단기숙소·외국인 환영 리빙텔",
    description:
      "서초역 도보 1분 Elivingtel. 강남 단기숙소·외국인 환영 리빙텔. 영어·일본어·중국어 응대. 개인 샤워실·외창·24시간 보안.",
  },
  en: {
    title: "Elivingtel | Cheap Seoul Accommodation in Gangnam · Monthly & Long-Term Stay",
    description:
      "Affordable accommodation in Gangnam, Seoul — 1-min walk from Seocho Stn (Line 2), 5-min from Gyodae Stn (Line 3). Private rooms for monthly rental & long-term stay, foreigners welcome. Daily / weekly / monthly. EN / JA / ZH / KO staff. Great for digital nomads, exchange students, working holiday, plastic-surgery recovery & medical-tourism long stays. Near Express Bus Terminal & Seoul Arts Center.",
  },
  ja: {
    title: "Elivingtel | 江南の安い宿・ソウル月極&長期滞在 外国人歓迎",
    description:
      "ソウル江南・瑞草駅徒歩1分の安い宿(個室)。月極アパート・長期滞在の外国人歓迎、1日/週/月単位OK。日本語スタッフ対応。ワーホリ・語学留学・美容整形の術後アフター長期滞在に最適。明洞より静かな江南エリア、高速ターミナル・芸術の殿堂も近く。",
  },
  zh: {
    title: "Elivingtel | 首尔江南便宜住宿・月租&长期住宿 外国人欢迎",
    description:
      "首尔江南瑞草站步行1分钟便宜住宿(个人房间)。月租公寓·长期住宿，外国人欢迎，日/周/月租自由选择。中文应对。适合留学、工作假期、整形手术术后长期恢复、医美长住。邻近高速巴士客运站与艺术殿堂。簡體/繁體中文 OK。",
  },
}

const KEYWORDS_BY_LOCALE: Record<Locale, string[]> = {
  ko: [
    "서초역 고시원",
    "서초역 리빙텔",
    "강남 고시원",
    "서초 단기 숙소",
    "서울 저렴한 숙소",
    "서초역 원룸텔",
    "서초역 외국인 숙소",
    "강남 단기 숙소",
    "강남 장기 숙소",
    "고속터미널 근처 고시원",
    "예술의전당 근처 숙소",
    "교대역 고시원",
    "강남 어학연수 숙소",
    "서울 자유여행 숙소 추천",
  ],
  en: [
    "cheap accommodation Seoul",
    "cheap hostel Seoul Gangnam",
    "Seoul short term stay for foreigners",
    "Seoul long term stay",
    "Seoul long stay accommodation",
    "Seoul monthly stay Gangnam",
    "Seoul private room monthly rental",
    "affordable accommodation Gangnam Seoul",
    "Seoul accommodation near subway Line 2",
    "Seocho Station accommodation",
    "Seoul digital nomad accommodation Gangnam",
    "Seoul working holiday housing",
    "Seoul exchange student housing Gangnam",
    "Seoul Airbnb alternative monthly",
    "Express Bus Terminal Seoul accommodation",
    "Seoul medical tourism stay Gangnam",
    "Seoul plastic surgery recovery stay",
    "Gangnam plastic surgery short/long term accommodation",
    "Seoul cosmetic surgery short/long stay",
    "accommodation for plastic surgery recovery Seoul",
  ],
  ja: [
    "ソウル 安い 宿 江南",
    "ソウル 安宿 外国人",
    "ソウル 短期 滞在 外国人",
    "ソウル 長期 滞在",
    "ソウル 1ヶ月 滞在",
    "江南 月極 個室",
    "瑞草駅 宿泊 個室",
    "ソウル 短期 滞在 安い",
    "韓国 ワーホリ 宿舎 ソウル",
    "韓国 語学留学 寮 江南",
    "ソウル 美容 整形 滞在",
    "ソウル 美容整形 短期/長期 滞在",
    "韓国 整形手術 術後 宿泊",
    "江南 整形 アフターケア 滞在",
    "高速ターミナル 近く 宿",
    "芸術の殿堂 近く 宿泊",
    "ソウル ノマド 滞在",
  ],
  zh: [
    "首尔 便宜 住宿",
    "首尔 短期 住宿 外国人",
    "首尔 长期 住宿",
    "首尔 一个月 住宿",
    "江南 月租 公寓",
    "江南 短租 房间",
    "瑞草站 住宿 个人房间",
    "首尔 学生 住宿 江南",
    "韩国 留学 宿舍 江南",
    "韩国 工作假期 住宿 首尔",
    "首尔 医美 整形 住宿",
    "首尔 整形手术 短期/长期 住宿",
    "江南 整形 术后 公寓",
    "韩国 整容 术后 长期 住宿",
    "首尔 自由行 住宿 推荐",
    "首尔地铁2号线 住宿",
    "高速巴士客运站 附近 住宿",
    "艺术殿堂 附近 住宿",
    "首爾 便宜 住宿",
    "首爾 月租 房間",
    "首爾 長期 住宿",
    "首爾 短租 房間",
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
          alt: "Elivingtel — Affordable Gangnam Seoul Accommodation near Seocho Station",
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
