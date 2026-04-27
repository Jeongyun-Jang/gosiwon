"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface TooltipProps {
    content: React.ReactNode
    children: React.ReactNode
    className?: string
    alwaysVisible?: boolean
}

const tooltipBubbleClass =
    "absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 text-xs text-white bg-black rounded shadow-lg whitespace-nowrap z-40 pointer-events-none"

function TooltipBubble({ content }: { content: React.ReactNode }) {
    return (
        <div className={tooltipBubbleClass}>
            {content}
            <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-black" />
        </div>
    )
}

export function SimpleTooltip({ content, children, className, alwaysVisible = false }: TooltipProps) {
    const [isHovered, setIsHovered] = React.useState(false)

    if (alwaysVisible) {
        return (
            <div className={cn("relative inline-block", className)}>
                {children}
                <TooltipBubble content={content} />
            </div>
        )
    }

    return (
        <div
            className={cn("relative inline-block", className)}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {children}
            {isHovered && <TooltipBubble content={content} />}
        </div>
    )
}
