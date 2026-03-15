"use client"

import Link from "next/link"
import { useTranslation } from "react-i18next"

export function Footer() {
  const { t } = useTranslation()
  return (
    <footer className="border-t border-stone-200 bg-white">
      <div className="container py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h4 className="text-sm font-semibold mb-4 text-stone-900">{t('footer.fast_links')}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-stone-600 hover:text-blue-900">
                  {t('nav.about')}
                </Link>
              </li>
              <li>
                <Link href="/facilities" className="text-stone-600 hover:text-blue-900">
                  {t('nav.facilities')}
                </Link>
              </li>
              {/* <li>
                <Link href="/rooms" className="text-stone-600 hover:text-amber-600">
                  잔여 객실 확인
                </Link>
              </li> */}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-4 text-stone-900">{t('footer.info')}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/common-facilities" className="text-stone-600 hover:text-blue-900">
                  {t('nav.common')}
                </Link>
              </li>
              <li>
                <Link href="/location" className="text-stone-600 hover:text-blue-900">
                  {t('nav.location')}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-stone-600 hover:text-blue-900">
                  {t('nav.contact')}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold mb-4 text-stone-900">{t('footer.support')}</h4>
            <div className="text-sm text-stone-600 space-y-2">
              <p>{t("footer.support_phone")}: 02-584-0260</p>
              <p>{t("footer.support_mobile")}: 010-3204-4961</p>
              <p>{t("footer.support_kakao")}: e-livingtel</p>
              <p>{t("footer.support_email")}: webmaster@elivingtel.co.kr</p>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-stone-200 text-center text-sm text-stone-600">
          <p>&copy; 2026 Elivingtel. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
