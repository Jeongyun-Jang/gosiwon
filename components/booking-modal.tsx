"use client"

import { useTranslation } from "react-i18next"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { ContactCards } from "@/components/contact-cards"

type BookingModalProps = {
  roomName?: string
  children: React.ReactNode
}

export function BookingModal({ roomName, children }: BookingModalProps) {
  const { t } = useTranslation()

  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[90dvh] overflow-y-auto rounded-3xl p-6 md:p-8">
        <DialogHeader className="mb-2">
          <DialogTitle className="text-xl md:text-2xl font-bold text-neutral-900">
            {t("booking_modal.title")}
          </DialogTitle>
          <DialogDescription className="text-sm md:text-base text-neutral-500 leading-relaxed">
            {roomName
              ? t("booking_modal.subtitle_with_room", { room: roomName })
              : t("booking_modal.subtitle")}
          </DialogDescription>
        </DialogHeader>
        <ContactCards />
      </DialogContent>
    </Dialog>
  )
}
