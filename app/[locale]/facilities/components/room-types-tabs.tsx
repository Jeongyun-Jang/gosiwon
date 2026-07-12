"use client"

import { useMemo, useState } from "react"
import { useTranslation } from "react-i18next"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { SimpleTooltip } from "@/components/ui/simple-tooltip"
import { Check, ArrowRight } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { useLocalizedHref } from "@/lib/use-locale"

const roomTypes = [
  {
    key: "shower_window_1",
    price: "450,000",
    type: "shower",
    image: "/images/room/1-3.webp",
    badgeKey: "room_card.badge_popular",
  },
  {
    key: "shower_small_window_2",
    price: "400,000",
    type: "shower",
    image: "/images/room/1-5.webp",
  },
  {
    key: "shower_corridor_1",
    price: "400,000",
    type: "shower",
    image: "/images/room/1-1.webp",
  },
  {
    key: "mini_window",
    price: "350,000",
    type: "mini",
    image: "/images/room/1-2.webp",
  },
  {
    key: "mini_corridor",
    price: "300,000",
    type: "mini",
    image: "/images/room/1-9.webp",
    badgeKey: "room_card.badge_lowest_price",
  },
] as const

type ActiveTab = "all" | "shower" | "mini"

type RoomType = {
  key: string
  price: string
  type: "shower" | "mini"
  image: string
  badgeKey?: string
}

type TabConfig = {
  value: ActiveTab
  label: string
  tooltip?: string
}

const tabs: TabConfig[] = [
  {
    value: "all",
    label: "pricing.all",
  },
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
]

export function RoomTypesTabs() {
  const { t } = useTranslation()
  const href = useLocalizedHref()
  const [activeTab, setActiveTab] = useState<ActiveTab>("all")

  const filteredRoomTypes = useMemo<RoomType[]>(() => {
    if (activeTab === "all") return [...roomTypes]
    return roomTypes.filter((room) => room.type === activeTab)
  }, [activeTab])

  return (
    <section className="section">
      <Reveal variant="up" className="text-center max-w-2xl mx-auto mb-12 md:mb-14">
        <span className="eyebrow mb-4">Rooms & Pricing</span>
        <h2 className="section-title mt-4 mb-4 text-balance">{t("pricing.title")}</h2>
        <p className="section-subtitle mx-auto mb-2">{t("pricing.range")}</p>
        <p className="text-sm text-neutral-500">{t("pricing.daily_price")}</p>
      </Reveal>

      <div className="flex justify-center mb-10 md:mb-12">
        <div className="inline-flex p-1.5 bg-neutral-100 rounded-full items-center gap-1">
          {tabs.map((tab) => {
            const button = (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className={cn(
                  "px-5 md:px-6 py-2.5 text-sm font-semibold rounded-full transition-all duration-300",
                  activeTab === tab.value
                    ? "bg-neutral-900 text-white shadow-soft"
                    : "text-neutral-600 hover:text-neutral-900"
                )}
                type="button"
              >
                {t(tab.label)}
              </button>
            )

            if (tab.tooltip && activeTab === tab.value) {
              return (
                <SimpleTooltip key={tab.value} content={t(tab.tooltip)} alwaysVisible>
                  {button}
                </SimpleTooltip>
              )
            }

            return button
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
        {filteredRoomTypes.map((room, index) => {
          const baseKey = room.key.replace(/_\d+$/, "")
          const name = t(`pricing.plans.${baseKey}.name`, room.key)
          const description = t(`pricing.plans.${baseKey}.description`, "")
          const features = Object.entries(
            t(`pricing.plans.${baseKey}.features`, { returnObjects: true }) as Record<
              string,
              string
            >
          )

          return (
            <Reveal
              as="article"
              key={`${activeTab}-${index}`}
              variant="up"
              delay={80 * index}
              className="group rounded-3xl overflow-hidden bg-white border border-neutral-200/80 shadow-soft flex flex-col hover-lift"
            >
              <div className="aspect-[4/3] bg-neutral-100 relative overflow-hidden">
                <Image
                  src={room.image}
                  alt={name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover img-hover"
                />
                {room.badgeKey && (
                  <span className="absolute top-4 left-4 inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white text-neutral-900 shadow-soft">
                    {t(room.badgeKey)}
                  </span>
                )}
                <div className="absolute top-4 right-4 inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-black/40 text-white backdrop-blur">
                  {room.type === "shower" ? t("room_card.private_shower") : t("room_card.shared_shower")}
                </div>
              </div>
              <div className="flex flex-col flex-1 p-6 md:p-7">
                <h3 className="text-lg md:text-xl font-bold text-neutral-900 mb-1.5 leading-tight">
                  {name}
                </h3>
                {description && (
                  <p className="text-sm text-neutral-500 mb-5 line-clamp-2 leading-relaxed">
                    {description}
                  </p>
                )}
                <div className="flex items-baseline gap-2 mb-5 pb-5 border-b border-neutral-100">
                  <span className="text-3xl font-bold text-neutral-900 tracking-tight">
                    {room.price}
                  </span>
                  <span className="text-sm text-neutral-500">{t("room_card.currency_unit")} / {t("pricing.period_monthly")}</span>
                </div>
                <ul className="space-y-2.5 mb-6 flex-1">
                  {features.map(([key, feature]) => (
                    <li key={key} className="flex items-start gap-2.5 text-sm text-neutral-600">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-accent/10 text-accent mt-0.5 shrink-0">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link href={href("/contact")} className="mt-auto">
                  <Button className="w-full group/btn" variant="default">
                    {t("pricing.book", "예약하기")}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5" />
                  </Button>
                </Link>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
