import { NextRequest, NextResponse } from "next/server"
import { DEFAULT_LOCALE, LOCALES, type Locale, isLocale } from "@/lib/locale"

const LOCALE_COOKIE = "NEXT_LOCALE"

const BOT_UA =
  /googlebot|bingbot|applebot|duckduckbot|baiduspider|yandexbot|yeti|daumoa|naverbot|facebookexternalhit|facebookcatalog|twitterbot|linkedinbot|slackbot|slack-imgproxy|telegrambot|whatsapp|kakaotalk-scrap|line-poker|discordbot|embedly|pinterest|skypeuripreview|redditbot|vkshare|w3c_validator|bitlybot/i

function detectLocale(request: NextRequest): Locale {
  const cookie = request.cookies.get(LOCALE_COOKIE)?.value
  if (cookie && isLocale(cookie)) return cookie

  const accept = request.headers.get("accept-language")
  if (accept) {
    const ranked = accept
      .split(",")
      .map((part) => {
        const [tag, q] = part.trim().split(";q=")
        return { tag: tag.toLowerCase(), q: q ? Number(q) : 1 }
      })
      .sort((a, b) => b.q - a.q)
    for (const { tag } of ranked) {
      const primary = tag.split("-")[0]
      if (primary === "zh") return "zh"
      if (isLocale(primary)) return primary as Locale
    }
  }
  return DEFAULT_LOCALE
}

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl

  const hasLocalePrefix = LOCALES.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`)
  )

  if (hasLocalePrefix) return NextResponse.next()

  const locale = detectLocale(request)
  const target = pathname === "/" ? `/${locale}` : `/${locale}${pathname}`
  const url = request.nextUrl.clone()
  url.pathname = target
  url.search = search

  const userAgent = request.headers.get("user-agent") ?? ""
  if (BOT_UA.test(userAgent)) {
    const botResponse = NextResponse.rewrite(url)
    botResponse.headers.set("Vary", "User-Agent")
    return botResponse
  }

  const response = NextResponse.redirect(url)
  response.headers.set("Vary", "User-Agent")
  response.cookies.set(LOCALE_COOKIE, locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  })
  return response
}

export const config = {
  matcher: [
    "/((?!_next/|api/|sitemap.xml|robots.txt|favicon.ico|images/|locales/|.*\\..*).*)",
  ],
}
