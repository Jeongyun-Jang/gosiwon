"use client"

import Link from "next/link"
import { useTranslation } from "react-i18next"
import { Phone, MessageCircle, Mail, MapPin } from "lucide-react"
import { useLocalizedHref } from "@/lib/use-locale"

export function Footer() {
  const { t } = useTranslation()
  const href = useLocalizedHref()
  return (
    <footer className="border-t border-neutral-200 bg-slate-900 text-neutral-300">
      <div className="container py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12">
          <div className="md:col-span-5">
            <Link href={href("/")} className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-neutral-900 font-bold text-sm">
                E
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-base font-bold text-white tracking-tight">Livingtel</span>
                <span className="text-[11px] text-neutral-400 tracking-wide">
                  Comfort & Convenient Stay
                </span>
              </span>
            </Link>
            <div className="mt-5 flex items-start gap-2 text-sm text-neutral-400">
              <MapPin className="h-4 w-4 mt-0.5 text-accent-bright shrink-0" />
              <span>{t("directions.address_short")}</span>
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500 mb-5">
              {t("footer.fast_links")}
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href={href("/about")} className="text-neutral-300">
                  {t("nav.about")}
                </Link>
              </li>
              <li>
                <Link href={href("/facilities")} className="text-neutral-300">
                  {t("nav.facilities")}
                </Link>
              </li>
              <li>
                <Link href={href("/common-facilities")} className="text-neutral-300">
                  {t("nav.common")}
                </Link>
              </li>
              <li>
                <Link href={href("/location")} className="text-neutral-300">
                  {t("nav.location")}
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500 mb-5">
              {t("footer.support")}
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-accent-bright">
                  <Phone className="h-3.5 w-3.5" />
                </span>
                <a href="tel:01032044961" className="text-neutral-300">
                  010-3204-4961
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-accent-bright">
                  <MessageCircle className="h-3.5 w-3.5" />
                </span>
                <span className="text-neutral-300">lovebicycle</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-accent-bright">
                  <Mail className="h-3.5 w-3.5" />
                </span>
                <a
                  href="mailto:webmaster@elivingtel.co.kr"
                  className="text-neutral-300 break-all"
                >
                  webmaster@elivingtel.co.kr
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs text-neutral-500">
          <p>&copy; 2026 Elivingtel. All rights reserved.</p>
          <p className="tracking-wide">Seocho-gu, Seoul · Korea</p>
        </div>
      </div>
    </footer>
  )
}
