import type { Metadata } from "next"
import dynamic from "next/dynamic"
import { Inter } from "next/font/google"
import "./globals.css"
// import { QuickMenu } from "@/components/quick-menu"
import { I18nProvider } from "@/components/i18n-provider"

const Header = dynamic(() => import("@/components/header").then((mod) => mod.Header), { ssr: false })
const Footer = dynamic(() => import("@/components/footer").then((mod) => mod.Footer), { ssr: false })

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: {
    default: "Elivingtel - 편안한 숙박 공간",
    template: "%s | Elivingtel",
  },
  description: "편안하고 안락한 숙박을 제공하는 Elivingtel입니다. 다양한 객실 타입과 공용시설을 갖춘 최적의 숙박 공간을 경험하세요.",
  keywords: ["숙박", "호텔", "게스트하우스", "Elivingtel", "객실", "숙박시설"],
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "https://elivingtel.com",
    siteName: "Elivingtel",
    title: "Elivingtel - 편안한 숙박 공간",
    description: "편안하고 안락한 숙박을 제공하는 Elivingtel입니다.",
  },
  robots: {
    index: false,
    follow: false,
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
          <main className="min-h-screen bg-stone-50">{children}</main>
          <Footer />
          {/* <QuickMenu /> */}
        </I18nProvider>
      </body>
    </html>
  )
}

