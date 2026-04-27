import type { Metadata } from "next"
import dynamic from "next/dynamic"
import { Inter } from "next/font/google"
import "./globals.css"
// import { QuickMenu } from "@/components/quick-menu"
import { I18nProvider } from "@/components/i18n-provider"

const Header = dynamic(() => import("@/components/header").then((mod) => mod.Header), { ssr: false })
const Footer = dynamic(() => import("@/components/footer").then((mod) => mod.Footer), { ssr: false })
const FloatingContactButton = dynamic(
  () => import("@/components/floating-contact-button").then((mod) => mod.FloatingContactButton),
  { ssr: false }
)

const inter = Inter({ subsets: ["latin"] })

const SITE_URL = "https://elivingtel.com"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Elivingtel | Seocho Station Goshiwon · Gangnam Short-Stay (서초역 고시원)",
    template: "%s | Elivingtel",
  },
  description:
    "Seocho Station Goshiwon Elivingtel — 1-min walk from Seocho Stn (Line 2), 5-min from Gyodae Stn (Line 3). Affordable private rooms in Gangnam, Seoul. Short & long stay. English / 日本語 / 中文 / 한국어 staff. 서초역 고시원·강남 단기숙소·외국인 환영 리빙텔.",
  keywords: [
    "서초역 고시원",
    "서초역 리빙텔",
    "강남 고시원",
    "서초 단기 숙소",
    "서초역 원룸텔",
    "서초역 외국인 숙소",
    "강남 단기 숙박",
    "Seocho goshiwon",
    "Seocho Station accommodation",
    "Gangnam short term stay Seoul",
    "Seoul monthly rent foreigners",
    "Seoul cheap accommodation",
    "Seocho-gu housing",
    "ソウル 短期 滞在",
    "ソウル コシウォン",
    "瑞草 考試院",
    "首尔 短租 公寓",
    "江南 月租 房间",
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
    type: "website",
    url: SITE_URL,
    siteName: "Elivingtel",
    title: "Elivingtel | Seocho Station Goshiwon · Gangnam Short-Stay",
    description:
      "1-min walk from Seocho Station. Affordable private rooms in Gangnam, Seoul. Short & long stay. English / 日本語 / 中文 / 한국어 support.",
    locale: "ko_KR",
    alternateLocale: ["en_US", "ja_JP", "zh_CN"],
    images: [
      {
        url: "/images/main/main-01.png",
        width: 1200,
        height: 630,
        alt: "Elivingtel — Seocho Station Goshiwon, Gangnam, Seoul",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Elivingtel | Seocho Station Goshiwon · Gangnam Short-Stay",
    description:
      "1-min from Seocho Stn. Private rooms in Gangnam, Seoul. Multilingual support: EN / JA / ZH / KO.",
    images: ["/images/main/main-01.png"],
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
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
  verification: {
    // Add Google Search Console / Naver / Bing verification codes here when available.
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko">
      <body className={inter.className}>
        <I18nProvider>
          <Header />
          <main className="min-h-screen bg-white">{children}</main>
          <Footer />
          <FloatingContactButton />
          {/* <QuickMenu /> */}
        </I18nProvider>
      </body>
    </html>
  )
}

