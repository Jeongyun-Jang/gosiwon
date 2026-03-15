/**
 * 이미지 경로를 정규화하는 유틸리티 함수
 * public 폴더 기준으로 경로를 반환합니다.
 */

/**
 * 이미지 경로를 반환합니다.
 * @param path - 이미지 경로 (예: "images/main-1.jpg" 또는 "/images/main-1.jpg")
 * @returns 정규화된 이미지 경로
 */
export function getImageUrl(path: string): string {
  // 경로가 이미 전체 URL인 경우 그대로 반환
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path
  }

  // public 폴더 기준으로 경로 정규화
  return path.startsWith("/") ? path : `/${path}`
}

/**
 * 여러 이미지 경로를 한 번에 변환합니다.
 */
export function getImageUrls(paths: string[]): string[] {
  return paths.map(getImageUrl)
}
