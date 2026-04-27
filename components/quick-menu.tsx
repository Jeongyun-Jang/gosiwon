"use client"

import { Phone, MessageCircle, Mail } from "lucide-react"
import { useState } from "react"

const CONTACT = {
  mobile: "010-3204-4961",
  kakao: "xoDLzX",
  email: "webmaster@elivingtel.co.kr",
}

export function QuickMenu() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="fixed z-40 flex flex-col gap-2 md:right-4 md:top-1/2 md:-translate-y-1/2 md:items-end bottom-4 right-4 items-end">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-md hover:bg-primary/90 transition-colors"
        aria-label={isOpen ? "퀵메뉴 닫기" : "고객지원 퀵메뉴 열기"}
        aria-expanded={isOpen}
      >
        <span className="text-sm font-semibold">
          {isOpen ? "×" : "문의"}
        </span>
      </button>

      {isOpen && (
        <div className="w-full md:w-64 rounded-lg border border-stone-200 bg-white p-4 shadow-md">
          <h4 className="text-sm font-semibold text-stone-900 mb-3">고객지원센터</h4>
          <ul className="space-y-3 text-sm text-stone-700">
            <li>
              <a
                href={`tel:${CONTACT.mobile.replace(/-/g, "")}`}
                className="flex items-center gap-2"
              >
                <Phone className="h-4 w-4 shrink-0" />
                <span>{CONTACT.mobile}</span>
              </a>
            </li>
            <li>
              {/* <a
                href={`https://pf.kakao.com/_${CONTACT.kakao}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              > */}
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>카카오톡ID: lovebicycle </span>
              {/* </a> */}
            </li>
            <li>
              <a
                href={`mailto:${CONTACT.email}`}
                className="flex items-center gap-2 break-all"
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
