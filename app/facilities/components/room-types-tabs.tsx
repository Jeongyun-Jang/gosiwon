"use client"

import { useMemo, useState } from "react"
import { useTranslation } from "react-i18next"
import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { SimpleTooltip } from "@/components/ui/simple-tooltip"

const roomTypes = [
  {
    key: "shower_window_1",
    price: "450,000",
    period: "1개월",
    type: "shower",
    day: "1일~",
    image: "/images/room/1-1.jpeg",
  },
  {
    key: "shower_small_window_2",
    price: "400,000",
    period: "1개월",
    type: "shower",
    day: "1일~",
    image: "/images/room/1-2.jpeg",
  },
  {
    key: "shower_corridor_1",
    price: "400,000",
    period: "1개월",
    type: "shower",
    day: "1일~",
    image: "/images/room/1-3.jpeg",
  },
  {
    key: "window_room",
    price: "350,000",
    period: "1개월",
    type: "mini",
    day: "1일~",
    image: "/images/room/1-4.jpeg",
  },
  {
    key: "corridor_room_2",
    price: "400,000",
    period: "1개월",
    type: "mini",
    day: "1일~",
    image: "/images/room/1-5.jpeg",
  },
  {
    key: "corridor_room",
    price: "300,000",
    period: "1개월",
    type: "mini",
    day: "1일~",
    image: "/images/room/1-7.jpeg",
  },
] as const

type ActiveTab = "all" | "shower" | "mini"

type RoomType = (typeof roomTypes)[number]

type TabConfig = {
  value: ActiveTab
  label: string
  tooltip?: string
}

const tabs: TabConfig[] = [
  {
    value: "shower",
    label: "pricing.shower",
    tooltip: "pricing.tooltip_shower",
  },
  {
    value: "mini",
    label: "pricing.mini",
    tooltip: "pricing.tooltip_mini",
  },
  // {
  //   value: "all",
  //   label: "전체보기",
  // },
]

export function RoomTypesTabs() {
  const { t } = useTranslation()
  const [activeTab, setActiveTab] = useState<ActiveTab>("shower")

  const filteredRoomTypes = useMemo<RoomType[]>(() => {
    if (activeTab === "all") return [...roomTypes]
    return roomTypes.filter((room) => room.type === activeTab)
  }, [activeTab])

  return (
    <section>
      <div className="text-center mb-12">
        <p className="text-muted-foreground text-lg mb-8">{t("pricing.subtitle")}</p>
        <p className="text-muted-foreground text-lg mb-8">{t("pricing.range")}</p>
      
        <div className="inline-flex p-1 bg-stone-200 rounded-lg items-center gap-1">
          {tabs.map((tab) => {
            const button = (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded-md transition-colors",
                  activeTab === tab.value
                    ? "bg-white text-stone-900 shadow-sm"
                    : "text-stone-600 hover:bg-white/50"
                )}
                type="button"
              >
                {t(tab.label)}
              </button>
            )

            if (tab.tooltip) {
              return (
                <SimpleTooltip key={tab.value} content={t(tab.tooltip)}>
                  {button}
                </SimpleTooltip>
              )
            }

            return button
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredRoomTypes.map((room, index) => (
          <Card key={index} className="overflow-hidden">
            <div className="aspect-video bg-gradient-to-br from-slate-200 to-slate-300 relative">
              <Image
                src={room.image}
                alt={t(`pricing.plans.${room.key.replace(/_\d+$/, '')}.name`, room.key)}
                fill
                className="object-cover"
              />
            </div>
            <CardHeader>
              <CardTitle>{t(`pricing.plans.${room.key.replace(/_\d+$/, '')}.name`, room.key)}</CardTitle>
              <CardDescription>
                {t(`pricing.plans.${room.key.replace(/_\d+$/, '')}.description`, '')}
                <div className="mt-2">
                  <span className="text-2xl font-bold text-stone-900">{room.price}원</span>
                  <span className="text-stone-600"> / {room.period}</span>
                </div>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{t("pricing.date", "이용가능일")}</span>
                  <span className="font-medium">{room.day}</span>
                </div>
              </div>
              <div className="border-t pt-4 mb-4">
                <h4 className="text-sm font-semibold mb-2">{t("pricing.features", "특징")}</h4>
                <ul className="space-y-2">
                  {Object.entries(t(`pricing.plans.${room.key.replace(/_\d+$/, '')}.features`, { returnObjects: true }) as Record<string, string>).map(([key, feature]) => (
                    <li key={key} className="flex items-center text-sm text-muted-foreground">
                      <span className="text-primary mr-2">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <Link href="/rooms">
                <Button className="w-full">{t("pricing.book", "예약하기")}</Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
