# 카카오맵 설정 가이드

## 사용해야 하는 키

**카카오맵 JavaScript API는 반드시 JavaScript 키를 사용해야 합니다.**

- ✅ **JavaScript 키** - 사용해야 함
- ❌ REST API 키 - 사용 불가
- ❌ 네이티브 앱 키 - 사용 불가

## 설정 방법

### 1. 카카오 개발자 콘솔 접속
https://developers.kakao.com

### 2. 애플리케이션 선택 또는 생성
- 내 애플리케이션 → 애플리케이션 선택

### 3. JavaScript 키 확인
- 앱 키 → **JavaScript 키** 복사
- 이 키를 `.env.local`에 설정

### 4. 플랫폼 설정 (중요!)
- 앱 설정 → 플랫폼
- Web 플랫폼 추가:
  - 사이트 도메인: `http://localhost:3000`
  - 저장 후 **적용** 버튼 클릭 (중요!)

### 5. 환경 변수 설정
`.env.local` 파일에 설정:
```
NEXT_PUBLIC_KAKAO_MAP_API_KEY=여기에_JavaScript_키_붙여넣기
```

### 6. 개발 서버 재시작
```bash
pnpm dev
```

## 문제 해결

### 403 Forbidden 오류
- 플랫폼 설정에서 `http://localhost:3000`이 등록되어 있는지 확인
- **적용** 버튼을 클릭했는지 확인
- JavaScript 키가 맞는지 확인

### CORS 오류
- 플랫폼 설정이 올바른지 확인
- 브라우저 캐시 삭제 후 새로고침

### 지도가 표시되지 않음
- 브라우저 콘솔(F12)에서 오류 메시지 확인
- API 키가 올바른지 확인
- 플랫폼 설정이 완료되었는지 확인
