# Elivingtel

Next.js App Router, Tailwind CSS, ShadCN UI를 사용하는 프로젝트입니다.

## 기술 스택

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **ShadCN UI**
- **카카오맵 API**

## 시작하기

### 의존성 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

### 환경 변수 설정

카카오맵을 사용하기 위해 환경 변수를 설정해야 합니다:

1. `.env.local` 파일을 프로젝트 루트에 생성합니다.
2. `env.example` 파일을 참고하여 카카오맵 API 키를 설정합니다.

```bash
# .env.local
NEXT_PUBLIC_KAKAO_MAP_API_KEY=your_kakao_map_api_key_here
```

카카오맵 API 키는 [카카오 개발자 콘솔](https://developers.kakao.com)에서 발급받을 수 있습니다.

### 빌드

```bash
npm run build
```

### 프로덕션 실행

```bash
npm start
```

## ShadCN UI 컴포넌트 추가

ShadCN UI 컴포넌트를 추가하려면 다음 명령어를 사용하세요:

```bash
npx shadcn-ui@latest add [component-name]
```

예시:
```bash
npx shadcn-ui@latest add button
npx shadcn-ui@latest add card
```

## 프로젝트 구조

```
elivingtel/
├── app/              # Next.js App Router
│   ├── layout.tsx   # 루트 레이아웃
│   ├── page.tsx     # 홈 페이지
│   └── globals.css  # 전역 스타일
├── components/       # React 컴포넌트
│   └── ui/          # ShadCN UI 컴포넌트
├── lib/             # 유틸리티 함수
│   └── utils.ts     # cn 함수 (클래스 병합)
├── public/          # 정적 파일
└── ...
```

