"use client"

import { useTranslation } from "react-i18next"
import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Phone, MessageCircle } from "lucide-react"


export function ContactCards() {
  const { t } = useTranslation()

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* 전화 문의 */}
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Phone className="h-6 w-6 text-primary" />
            </div>
            <div>
              <CardTitle>{t("contact_cards.support.title")}</CardTitle>
              <CardDescription>{t("contact_cards.support.description")}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <p className="text-lg font-semibold mb-1">010-3204-4961</p>
              <p className="text-sm text-muted-foreground">
                {t("contact_cards.support.email")}
              </p>
            </div>
            {/* <Button className="w-full" size="lg">
              <Phone className="h-4 w-4 mr-2" />
              전화 걸기
            </Button> */}
          </div >
        </CardContent>
      </Card>

      {/* 카카오톡 채널 */}
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <MessageCircle className="h-6 w-6 text-primary" />
            </div>
            <div>
              <CardTitle>{t("contact_cards.kakao.title")}</CardTitle>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <p className="text-2xl font-bold mb-2">{t("contact_cards.kakao.id")}</p>
              <p className="text-sm text-muted-foreground">
                {t("contact_cards.kakao.description")}
              </p>
            </div>
            <button 
              className="w-full flex items-center justify-center px-3 py-2 rounded-lg transition-colors hover:opacity-90"
              style={{ backgroundColor: '#FEE500' }}
              onClick={() => window.open('https://pf.kakao.com/_xoDLzX', '_blank')}
            >
              <Image
                src="/images/logo/icon-kakao.png"
                alt="Kakao Talk"
                width={32}
                height={32}
                className="mr-3"
              />
              <span className="font-bold text-md" style={{ color: '#191919' }}>
                {t("contact_cards.kakao.button")}
              </span>
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
