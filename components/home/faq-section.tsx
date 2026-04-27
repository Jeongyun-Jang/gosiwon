"use client"

import { useState } from "react"
import { useTranslation } from "react-i18next"
import { Plus, MessageCircle, Phone } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function FAQSection() {
  const { t } = useTranslation()
  const [openItems, setOpenItems] = useState<number[]>([])

  const faqItems = [
    { id: 1, questionKey: "faq.items.deposit.question", answerKey: "faq.items.deposit.answer" },
    { id: 2, questionKey: "faq.items.foreigners.question", answerKey: "faq.items.foreigners.answer" },
    { id: 3, questionKey: "faq.items.short_term.question", answerKey: "faq.items.short_term.answer" },
  ]

  const toggleItem = (id: number) => {
    setOpenItems((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  return (
    <section className="section surface">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-14">
          {/* Left column — heading + CTA */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <span className="eyebrow mb-4">FAQ</span>
            <h2 className="section-title mt-4 mb-5 text-balance">
              {t("faq.title")}
            </h2>
            <p className="section-subtitle mb-8">
              궁금한 점은 언제든 문의해 주세요. 빠르게 답변 드립니다.
            </p>
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 max-w-sm">
              <a href="tel:01032044961">
                <Button variant="cta" className="w-full">
                  <Phone className="h-4 w-4" />
                  010-3204-4961
                </Button>
              </a>
              <a href="https://pf.kakao.com/_xoDLzX" target="_blank" rel="noopener noreferrer">
                <Button variant="outline" className="w-full">
                  <MessageCircle className="h-4 w-4" />
                  카카오톡 문의
                </Button>
              </a>
            </div>
          </div>

          {/* Right column — FAQ items */}
          <div className="lg:col-span-7">
            <div className="space-y-3">
              {faqItems.map((item) => {
                const isOpen = openItems.includes(item.id)
                return (
                  <div
                    key={item.id}
                    className={`bg-white rounded-2xl border transition-all duration-300 ${
                      isOpen
                        ? "border-neutral-900 shadow-card"
                        : "border-neutral-200/80"
                    }`}
                  >
                    <button
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      className="w-full px-6 md:px-7 py-5 md:py-6 text-left flex items-center justify-between gap-4"
                    >
                      <span className="text-base md:text-lg font-semibold text-neutral-900 leading-snug">
                        {t(item.questionKey)}
                      </span>
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-full shrink-0 transition-all duration-300 ${
                          isOpen ? "bg-accent text-white rotate-45" : "bg-neutral-100 text-neutral-700"
                        }`}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>
                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-6 md:px-7 pb-6 md:pb-7 text-neutral-600 leading-relaxed">
                          {t(item.answerKey)}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
