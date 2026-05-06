import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { KakaoMap } from "@/components/kakao-map"

export function IntroSection() {
  return (
    <section className="py-16 bg-stone-50">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* 소개 1 */}
          <Card>
            <CardHeader>
              <CardTitle>지점 소개</CardTitle>
              <CardDescription>서초역 도보 1분 거리</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-stone-700">
                e리빙텔 서초점은 서초역에서 도보 1분 거리에 위치한 초역세권 고시텔입니다.
              </p>
            </CardContent>
          </Card>

          {/* 소개 2 */}
          <Card>
            <CardHeader>
              <CardTitle>주변 환경</CardTitle>
              <CardDescription>편리한 생활 인프라</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-stone-700">
                서울교육대학교 등 주요 대학과 인접해 있습니다.
                편의점, 다이소, 맛집 등 다양한 편의시설이 도보권에 있어 생활이 매우 편리합니다.
              </p>
            </CardContent>
          </Card>

          {/* 지도 */}
          <Card>
            <CardHeader>
              <CardTitle>오시는 길</CardTitle>
              <CardDescription>서울특별시 서초구 반포대로30길 12-3, 3층</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="aspect-video rounded-lg overflow-hidden">
                <KakaoMap
                  latitude={37.4915}
                  longitude={127.0094}
                  level={3}
                />
              </div>
              <p className="text-sm text-stone-600 mt-4">
                서초역 1번 출구에서 직진 후 우회전 (도보 1분)
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
