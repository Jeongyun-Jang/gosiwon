"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import Script from "next/script"

interface KakaoMapProps {
  latitude?: number
  longitude?: number
  level?: number
  className?: string
}

declare global {
  interface Window {
    kakao: any
  }
}

export function KakaoMap({
  latitude = 37.4915, // 반포대로30길 12-3 위도
  longitude = 127.0094, // 반포대로30길 12-3 경도
  level = 3,
  className = "",
}: KakaoMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<any>(null)
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const initMap = useCallback(() => {
    if (!mapRef.current || !window.kakao?.maps) {
      console.error("지도 컨테이너 또는 카카오맵이 없습니다.")
      setError("지도를 초기화할 수 없습니다.")
      setIsLoading(false)
      return
    }

    try {
      // 기존 지도가 있으면 제거
      if (mapInstanceRef.current) {
        mapInstanceRef.current = null
      }

      const container = mapRef.current
      const options = {
        center: new window.kakao.maps.LatLng(latitude, longitude),
        level: level,
      }

      const map = new window.kakao.maps.Map(container, options)
      mapInstanceRef.current = map

      // 마커 추가
      const markerPosition = new window.kakao.maps.LatLng(latitude, longitude)
      const marker = new window.kakao.maps.Marker({
        position: markerPosition,
      })
      marker.setMap(map)

      // 인포윈도우 추가 (선택사항)
      const infowindow = new window.kakao.maps.InfoWindow({
        content: '<div style="padding:5px;font-size:12px;">서울특별시 서초구 반포대로30길 12-3</div>',
      })
      infowindow.open(map, marker)

      setIsLoading(false)
      setError(null)
    } catch (err) {
      console.error("지도 초기화 오류:", err)
      setError("지도를 표시하는데 오류가 발생했습니다.")
      setIsLoading(false)
    }
  }, [latitude, longitude, level])

  useEffect(() => {
    // 카카오맵이 로드되면 지도 초기화
    if (window.kakao && window.kakao.maps) {
      initMap()
    }
  }, [initMap])

  // 카카오맵 스크립트 로드 완료 후 초기화
  const handleScriptLoad = () => {
    if (window.kakao && window.kakao.maps) {
      window.kakao.maps.load(() => {
        setIsLoading(false)
        initMap()
      })
    }
  }

  const handleScriptError = () => {
    const apiKey = process.env.NEXT_PUBLIC_KAKAO_MAP_API_KEY
    console.error("카카오맵 스크립트를 로드하는데 실패했습니다.")
    console.error("사용 중인 API 키:", apiKey ? `${apiKey.substring(0, 8)}...` : "없음")
    console.error("⚠️ JavaScript 키를 사용하고 있는지 확인하세요!")
    setError(
      "지도를 불러오는데 실패했습니다.\n\n" +
      "✅ 확인 사항:\n" +
      "1. JavaScript 키를 사용하고 있는지 확인 (REST API 키 아님!)\n" +
      "2. 카카오 개발자 콘솔 → 앱 설정 → 플랫폼\n" +
      "3. Web 플랫폼에 http://localhost:3000 추가\n" +
      "4. 저장 후 '적용' 버튼 클릭 (중요!)\n" +
      "5. 페이지 새로고침 (Cmd+Shift+R 또는 Ctrl+Shift+R)"
    )
    setIsLoading(false)
  }

  if (error) {
    return (
      <div
        className={`w-full h-full rounded-lg bg-slate-100 flex items-center justify-center ${className}`}
        style={{ minHeight: "200px" }}
      >
        <div className="text-center p-4">
          <p className="text-sm text-muted-foreground mb-2">{error}</p>
          <p className="text-xs text-muted-foreground">
            브라우저 콘솔을 확인해주세요.
          </p>
        </div>
      </div>
    )
  }

  const apiKey = process.env.NEXT_PUBLIC_KAKAO_MAP_API_KEY

  if (!apiKey) {
    return (
      <div
        className={`w-full h-full rounded-lg bg-slate-100 flex items-center justify-center ${className}`}
        style={{ minHeight: "200px" }}
      >
        <div className="text-center p-4">
          <p className="text-sm text-muted-foreground mb-2">
            API 키가 설정되지 않았습니다.
          </p>
          <p className="text-xs text-muted-foreground">
            .env.local 파일에 NEXT_PUBLIC_KAKAO_MAP_API_KEY를 설정해주세요.
          </p>
        </div>
      </div>
    )
  }

  return (
    <>
      <Script
        src={`https://dapi.kakao.com/v2/maps/sdk.js?appkey=${apiKey}&autoload=false`}
        strategy="afterInteractive"
        onLoad={handleScriptLoad}
        onError={handleScriptError}
      />
      <div className="relative w-full h-full">
        {isLoading && (
          <div className="absolute inset-0 bg-slate-100 flex items-center justify-center rounded-lg z-10">
            <p className="text-sm text-muted-foreground">지도를 불러오는 중...</p>
          </div>
        )}
        <div
          ref={mapRef}
          className={`w-full h-full rounded-lg ${className}`}
          style={{ minHeight: "200px" }}
        />
      </div>
    </>
  )
}
