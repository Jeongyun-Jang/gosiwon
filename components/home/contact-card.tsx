"use client"

import { useTranslation } from "react-i18next"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Phone, MessageCircle } from "lucide-react"

export function ContactCard() {
  const { t } = useTranslation()

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
            <Phone className="h-6 w-6 text-primary" />
          </div>
          <div>
            <CardTitle>{t("contact_cards.support.title")}</CardTitle>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <p className="text-2xl font-bold mb-2">TEL: 02-584-0260</p>
            <p className="text-lg font-semibold mb-1">PHONE: 010-3204-4961</p>
            {/* <p className="text-sm text-muted-foreground">
              이메일: webmaster@elivingtel.co.kr
            </p> */}
          </div>
          <div className="flex gap-x-2">
            {/* <Button className="w-full" size="lg" onClick={() => window.location.href = 'tel:02-584-0260'}>
              <Phone className="h-4 w-4 mr-2 align-middle" />
              전화 걸기
            </Button> */}

            <Button className="w-full" size="lg" onClick={() => window.open('https://pf.kakao.com/_xoDLzX', '_blank')}>
              <MessageCircle className="h-4 w-4 mr-2 align-middle" />
              {t("home_contact.kakao_inquiry")}
            </Button>
          </div>
        </div >
      </CardContent>
    </Card>
  )
}
