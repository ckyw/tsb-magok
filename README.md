# TapShopBar 마곡점 캠페인 랜딩페이지

첨부된 375px Figma PDF 레퍼런스를 기준으로 만든 모바일 퍼스트 정적 랜딩페이지입니다. 별도 빌드 과정 없이 Vercel에 배포할 수 있습니다.

## 로컬 실행

```bash
python3 -m http.server 4173
```

브라우저에서 `http://localhost:4173`을 엽니다.

## 운영 전 필수 설정

`index.html`의 `window.TSB_CONFIG`에서 아래 값을 운영값으로 변경합니다.

- `gtmId`: 실제 GTM Container ID
- `naverPlaceUrl`: 탭샵바 마곡점의 직접 네이버 플레이스 URL
- `reservationUrl`: 탭샵바 마곡점의 직접 네이버 예약 URL

현재 CTA는 운영 URL이 전달되기 전에도 동작하도록 네이버 검색 결과를 기본 목적지로 사용합니다. URL의 모든 `utm_*` 쿼리 파라미터는 두 CTA 목적지에 유지됩니다.

GTM 이벤트:

- `click_naver_place`
- `click_reservation`

각 이벤트에는 `link_url`, `link_location`이 함께 전달됩니다.

## 이미지 교체

`assets/images`의 WebP 파일은 첨부 레퍼런스에서 만든 임시 프리뷰입니다. 최종 이미지 에셋이 준비되면 같은 파일명으로 교체하면 레이아웃 변경 없이 반영됩니다.

- `hero-reference.webp`
- `interior-bar-reference.webp`
- `wine-tap-reference.webp`
- `scene-solo-reference.webp`
- `scene-together-reference.webp`
- `scene-private-reference.webp`

권장: 긴 변 1600px 이하, WebP quality 75-82, 각 파일 300KB 이하.

## 배포

GitHub 저장소에 push한 뒤 Vercel에서 저장소를 Import하고 Framework Preset을 `Other`로 선택합니다. Build Command와 Output Directory는 비워 둡니다.
