"use client"

import Image from "next/image"
import { getImageUrl } from "@/lib/image-utils"
import { useState } from "react"

interface CustomImageProps {
  src: string
  alt: string
  fill?: boolean
  width?: number
  height?: number
  className?: string
  priority?: boolean
  sizes?: string
  objectFit?: "contain" | "cover" | "fill" | "none" | "scale-down"
}

/**
 * public 폴더에서 이미지를 로드하는 Image 컴포넌트
 */
export function CustomImage({
  src,
  alt,
  fill,
  width,
  height,
  className,
  priority = false,
  sizes,
  objectFit = "cover",
}: CustomImageProps) {
  const [error, setError] = useState(false)
  const imageUrl = getImageUrl(src)

  // 에러 발생 시 플레이스홀더 표시
  if (error) {
    return (
      <div
        className={`bg-slate-200 flex items-center justify-center ${className || ""}`}
        style={fill ? undefined : { width, height }}
      >
        <span className="text-slate-400 text-sm">이미지를 불러올 수 없습니다</span>
      </div>
    )
  }

  if (fill) {
    return (
      <Image
        src={imageUrl}
        alt={alt}
        fill
        className={className}
        priority={priority}
        sizes={sizes}
        style={{ objectFit: objectFit }}
        onError={() => setError(true)}
      />
    )
  }

  return (
    <Image
      src={imageUrl}
      alt={alt}
      width={width}
      height={height}
      className={className}
      priority={priority}
      sizes={sizes}
      style={{ objectFit: objectFit }}
      onError={() => setError(true)}
    />
  )
}
