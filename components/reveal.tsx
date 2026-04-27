"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

type Variant = "up" | "fade" | "left" | "right" | "scale"

interface RevealProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: keyof JSX.IntrinsicElements
  variant?: Variant
  delay?: number
  duration?: number
  threshold?: number
  rootMargin?: string
  once?: boolean
}

const variantClass: Record<Variant, string> = {
  up: "",
  fade: "reveal-fade",
  left: "reveal-left",
  right: "reveal-right",
  scale: "reveal-scale",
}

export function Reveal({
  as: Tag = "div",
  variant = "up",
  delay = 0,
  duration,
  threshold = 0.15,
  rootMargin = "0px 0px -8% 0px",
  once = true,
  className,
  style,
  children,
  ...rest
}: RevealProps) {
  const ref = React.useRef<HTMLElement | null>(null)
  const [visible, setVisible] = React.useState(false)

  React.useEffect(() => {
    const el = ref.current
    if (!el) return

    if (typeof window !== "undefined") {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      if (reduced) {
        setVisible(true)
        return
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            if (once) observer.unobserve(entry.target)
          } else if (!once) {
            setVisible(false)
          }
        })
      },
      { threshold, rootMargin }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, rootMargin, once])

  const mergedStyle: React.CSSProperties = {
    ...style,
    transitionDelay: delay ? `${delay}ms` : undefined,
    transitionDuration: duration ? `${duration}ms` : undefined,
  }

  return React.createElement(
    Tag,
    {
      ref,
      className: cn("reveal", variantClass[variant], visible && "is-visible", className),
      style: mergedStyle,
      ...rest,
    },
    children
  )
}
