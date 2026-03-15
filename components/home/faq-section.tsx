"use client"

import { useState } from "react"
import { useTranslation } from "react-i18next"
import { ChevronDown } from "lucide-react"

export function FAQSection() {
  const { t } = useTranslation()
  const [openItems, setOpenItems] = useState<number[]>([])

  const faqItems = [
    {
      id: 1,
      questionKey: "faq.items.deposit.question",
      answerKey: "faq.items.deposit.answer"
    },
    {
      id: 2,
      questionKey: "faq.items.foreigners.question",
      answerKey: "faq.items.foreigners.answer"
    },
    {
      id: 3,
      questionKey: "faq.items.short_term.question",
      answerKey: "faq.items.short_term.answer"
    }
  ]

  const toggleItem = (id: number) => {
    setOpenItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    )
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="container">
        <h2 className="text-3xl font-bold text-center mb-12 text-[#191f28]">
          {t('faq.title')}
        </h2>
        <div className="max-w-3xl mx-auto space-y-4">
          {faqItems.map((item) => (
            <div 
              key={item.id}
              className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => toggleItem(item.id)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
              >
                <span className="text-lg font-medium text-[#191f28]">
                  {t(item.questionKey)}
                </span>
                <ChevronDown 
                  className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${
                    openItems.includes(item.id) ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div 
                className={`overflow-hidden transition-all duration-300 ${
                  openItems.includes(item.id) ? 'max-h-48' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-2 text-gray-600 min-h-12 flex items-center">
                  {t(item.answerKey)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
