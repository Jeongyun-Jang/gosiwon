import type { Metadata } from "next"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export const metadata: Metadata = {
  title: "서초역 고시원 Elivingtel 객실 확인 | 강남 단기숙소 · 외국인 환영 리빙텔",
  description: "서초역 고시원 Elivingtel 실시간 잔여 객실 확인. 강남 단기숙소, 외국인어 가능. 스탠다드, 디럭스, 스위트 룸 예약하세요.",
  keywords: ["서초역 고시원 객실", "서초역 리빙텔", "강남 고시원", "서초 단기 숙소", "서초역 원룸텔"],
}

const availableRooms = [
  {
    type: "스탠다드 룸",
    available: 3,
    price: 50000,
  },
  {
    type: "디럭스 룸",
    available: 2,
    price: 80000,
  },
  {
    type: "스위트 룸",
    available: 1,
    price: 120000,
  },
]

export default function RoomsPage() {
  return (
    <div className="container py-16">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">서초역 고시원 Elivingtel 잔여 객실 확인</h1>
          <p className="text-muted-foreground text-lg">
            실시간으로 확인 가능한 잔여 객실입니다
          </p>
        </div>

        <div className="space-y-6 mb-8">
          {availableRooms.map((room, index) => (
            <Card key={index}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle>{room.type}</CardTitle>
                    <CardDescription>
                      잔여 객실: <span className="font-semibold text-foreground">{room.available}개</span>
                    </CardDescription>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold">{room.price.toLocaleString()}원</div>
                    <div className="text-sm text-muted-foreground">1박 기준</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center">
                  <div className="text-sm text-muted-foreground">
                    {room.available > 0 ? (
                      <span className="text-green-600 font-medium">예약 가능</span>
                    ) : (
                      <span className="text-red-600 font-medium">예약 불가</span>
                    )}
                  </div>
                  {/* <Button disabled={room.available === 0}>
                    {room.available > 0 ? "예약하기" : "예약 불가"}
                  </Button> */}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="bg-slate-50">
          <CardContent className="pt-6">
            <p className="text-sm text-muted-foreground text-center">
              * 잔여 객실 정보는 실시간으로 업데이트됩니다.
              <br />
              * 정확한 예약 및 문의는 상담문의 페이지를 이용해주세요.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
