"use client"

import * as React from "react"
import Image from "next/image"
import { useTranslation } from "react-i18next"
import { Phone, MessageCircle, Mail, X, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const CONTACT = {
  mobile: "010-3204-4961",
  mobileTel: "01032044961",
  kakaoId: "lovebicycle",
  // kakaoUrl: "https://pf.kakao.com/_xoDLzX",
  whatsappUrl: "https://wa.me/821032044961",
  email: "webmaster@elivingtel.co.kr",
}

export function FloatingContactButton() {
  const { t } = useTranslation()
  const [isOpen, setIsOpen] = React.useState(false)

  React.useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [isOpen])

  return (
    <>
      <div
        onClick={() => setIsOpen(false)}
        className={cn(
          "fixed inset-0 z-40 bg-black/20 backdrop-blur-sm transition-opacity duration-300",
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        aria-hidden="true"
      />

      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 md:bottom-8 md:right-8">
        {isOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t("intro_cards.contact.title")}
            className="w-[calc(100vw-2.5rem)] max-w-[320px] overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-neutral-200"
          >
            <div className="flex items-center justify-between border-b border-neutral-100 px-5 py-4">
              <h3 className="text-[15px] font-semibold text-neutral-900">
                {t("intro_cards.contact.title")}
              </h3>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="close"
                className="flex h-8 w-8 items-center justify-center rounded-full text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <ul className="divide-y divide-neutral-100">
              <li>
                <a
                  href={`tel:${CONTACT.mobileTel}`}
                  className="flex items-center gap-3 px-5 py-3.5 hover:bg-neutral-50"
                >
                  <Phone className="h-4 w-4 shrink-0 text-neutral-400" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-neutral-400">
                      {t("intro_cards.contact.phone")}
                    </p>
                    <p className="truncate text-[14px] font-semibold text-neutral-900 tabular-nums">
                      {CONTACT.mobile}
                    </p>
                  </div>
                </a>
              </li>
              <li className="flex items-center gap-3 px-5 py-3.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-neutral-400" />
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-neutral-400">
                    {t("intro_cards.contact.kakao")}
                  </p>
                  <p className="truncate text-[14px] font-semibold text-neutral-900">
                    {CONTACT.kakaoId}
                  </p>
                </div>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="flex items-center gap-3 px-5 py-3.5 hover:bg-neutral-50"
                >
                  <Mail className="h-4 w-4 shrink-0 text-neutral-400" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-medium uppercase tracking-wider text-neutral-400">
                      {t("intro_cards.contact.email")}
                    </p>
                    <p className="truncate text-[13px] font-medium text-neutral-700">
                      {CONTACT.email}
                    </p>
                  </div>
                </a>
              </li>
            </ul>

            <div className="flex flex-col gap-2 px-5 pb-5 pt-4">
              <Button
                asChild
                className="h-11 w-full rounded-xl bg-neutral-900 text-[14px] font-semibold text-white hover:bg-neutral-800"
              >
                <a href={`tel:${CONTACT.mobileTel}`}>
                  {t("intro_cards.contact.call")}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-11 w-full rounded-xl border-[#25D366]/40 bg-[#25D366]/10 text-[14px] font-semibold text-[#128C43] hover:bg-[#25D366]/20 hover:border-[#25D366]/60"
              >
                <a
                  href={CONTACT.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </Button>
              {/* <Button
                asChild
                variant="outline"
                className="h-11 w-full rounded-xl border-0 bg-[#FEE500] text-[14px] font-semibold text-black hover:bg-[#FEE500]/90"
              >
                <a
                  href={CONTACT.kakaoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src="/images/logo/icon-kakao.png"
                    alt="KakaoTalk"
                    width={20}
                    height={20}
                  />
                  <span>{t("intro_cards.contact.kakao_channel")}</span>
                </a>
              </Button> */}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={isOpen ? "close contact" : "open contact"}
          className={cn(
            "flex h-14 w-14 items-center justify-center rounded-full shadow-md ring-1",
            isOpen
              ? "bg-white text-accent ring-neutral-200"
              : "bg-accent text-white ring-neutral-900"
          )}
        >
          {isOpen ? <X className="h-5 w-5" /> : <Phone className="h-5 w-5" />}
        </button>
      </div>
    </>
  )
}
