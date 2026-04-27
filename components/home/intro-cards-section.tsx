"use client"

import { useTranslation } from "react-i18next"
import { Button } from "@/components/ui/button"
import { Phone, Train, Globe, MessageCircle, Mail, Check, ArrowRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export function IntroCardsSection() {
  const { t } = useTranslation()

  return (
    <section className="section bg-white">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-14 md:mb-20">
          <span className="eyebrow mb-4">Why Elivingtel</span>
          <h2 className="section-title mt-4 mb-4 text-balance">{t("intro_cards.title")}</h2>
          <p className="section-subtitle mx-auto">
            서초의 중심, 합리적인 가격, 그리고 외국인까지 환영하는 편안한 숙소.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {/* Contact card — featured (dark) */}
          <div className="md:col-span-1 group relative rounded-3xl bg-slate-900 text-white p-7 md:p-8 overflow-hidden flex flex-col">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-accent/30 rounded-full blur-3xl" />
            <div className="relative flex-1">
              <div className="flex items-center gap-3 mb-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 backdrop-blur">
                  <Phone className="h-5 w-5 text-accent-bright" />
                </span>
                <h3 className="text-xl font-bold">{t("intro_cards.contact.title")}</h3>
              </div>
              <ul className="space-y-3 text-sm text-white/80 mb-7">
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-white/50 shrink-0" />
                  <span>010-3204-4961</span>
                </li>
                <li className="flex items-center gap-3">
                  <MessageCircle className="h-4 w-4 text-white/50 shrink-0" />
                  <span>e-livingtel</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-white/50 shrink-0" />
                  <span className="break-all">webmaster@elivingtel.co.kr</span>
                </li>
              </ul>
            </div>
            <div className="relative flex flex-col gap-2">
              <Button
                className="w-full bg-white text-neutral-900 hover:bg-white shadow-soft"
                asChild
              >
                <a href="tel:01032044961">
                  {t("intro_cards.contact.call")}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <Button
                variant="outline"
                className="w-full bg-[#f9e000] border-white/20 text-black hover:bg-white shadow-none"
                asChild
              >
                <a
                  href="https://pf.kakao.com/_xoDLzX"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src="/images/logo/icon-kakao.png"
                    alt="Kakao Talk"
                    width={24}
                    height={24}
                  />
                  <span>{t("intro_cards.contact.kakao_channel")}</span>
                </a>
              </Button>
            </div>
          </div>

          {/* Access card */}
          <div className="rounded-3xl border border-neutral-200/80 bg-white p-7 md:p-8 flex flex-col">
            <div className="flex items-center gap-3 mb-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                <Train className="h-5 w-5" />
              </span>
              <h3 className="text-xl font-bold text-neutral-900">{t("intro_cards.access.title")}</h3>
            </div>
            <ul className="space-y-3 flex-1">
              {[0, 1, 2, 3].map((i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-neutral-600 leading-relaxed">
                  <Check className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                  <span>{t(`intro_cards.access.items.${i}`).replace(/^•\s*/, "")}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Global card */}
          <div className="rounded-3xl border border-neutral-200/80 bg-white p-7 md:p-8 flex flex-col">
            <div className="flex items-center gap-3 mb-5">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                <Globe className="h-5 w-5" />
              </span>
              <h3 className="text-xl font-bold text-neutral-900">{t("intro_cards.global.title")}</h3>
            </div>
            <ul className="space-y-3 mb-6 flex-1">
              {[0, 1, 2].map((i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-neutral-600 leading-relaxed">
                  <Check className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                  <span>{t(`intro_cards.global.items.${i}`).replace(/^•\s*/, "")}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-1.5">
              <span className="chip">EN</span>
              <span className="chip">中文</span>
              <span className="chip">日本語</span>
              <span className="chip">한국어</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
