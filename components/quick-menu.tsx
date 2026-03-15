"use client"

import { Phone, MessageCircle, Mail } from "lucide-react"
import { useState } from "react"

const CONTACT = {
  tel: "02-584-0260",
  mobile: "010-3204-4961",
  kakao: "xoDLzX",
  email: "webmaster@elivingtel.co.kr",
}

export function QuickMenu() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="fixed z-40 flex flex-col gap-2 md:right-4 md:top-1/2 md:-translate-y-1/2 md:items-end bottom-4 right-4 items-end">
      {/* Toggle button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-900 text-white shadow-lg hover:bg-blue-800 transition-colors"
        aria-label={isOpen ? "퀵메뉴 닫기" : "고객지원 퀵메뉴 열기"}
      >
        <span className="text-sm font-semibold">
          {isOpen ? "×" : "문의"}
        </span>
      </button>

      {/* Quick menu panel */}
      {isOpen && (
        <div className="w-full md:w-64 rounded-lg border border-stone-200 bg-white p-4 shadow-lg">
          <h4 className="text-sm font-semibold text-stone-900 mb-3">고객지원센터</h4>
          <ul className="space-y-3 text-sm text-stone-700">
            <li>
              <a
                href={`tel:${CONTACT.tel.replace(/-/g, "")}`}
                className="flex items-center gap-2 hover:text-blue-900 transition-colors"
              >
                <Phone className="h-4 w-4 shrink-0" />
                <span>전화: {CONTACT.tel}</span>
              </a>
            </li>
            <li>
              <a
                href={`tel:${CONTACT.mobile.replace(/-/g, "")}`}
                className="flex items-center gap-2 hover:text-blue-900 transition-colors"
              >
                <Phone className="h-4 w-4 shrink-0" />
                <span>Phone: {CONTACT.mobile}</span>
              </a>
            </li>
            <li>
              <a
                href={`https://pf.kakao.com/_${CONTACT.kakao}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-blue-900 transition-colors"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>카카오톡ID: e-livingtel </span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-center gap-2 hover:text-blue-900 transition-colors break-all"
              >
                <Mail className="h-4 w-4 shrink-0" />
                <span>{CONTACT.email}</span>
              </a>
            </li>
          </ul>
        </div>
      )}
    </div>
  )
}
