# Fusion Korea

부부가 서로를 다시 발견하는 3일 — Fusion Korea 안내 랜딩 페이지.
Next.js(App Router) + TypeScript, 런타임 의존성 없음(Next/React 제외), 모바일 우선 단일 페이지.

## 실행

```bash
npm install
npm run dev      # 개발 서버
npm run build    # 프로덕션 빌드 (정적 사전 렌더링 포함)
npm run smoke    # 필수 문구/구현 스모크 체크 (scripts/smoke.mjs)
```

## 구조

```
app/
  layout.tsx      # ko 메타데이터(OG 기본값 포함), 뷰포트/테마색
  page.tsx        # 전체 섹션 (히어로 → 인식 → 대상 → 3일 여정 → 경험 →
                  #   프라이버시 → 성과 → 해외 후기 → 일정 구성 → 진행/주최 →
                  #   FAQ → 마감 CTA)
  components.tsx  # 클라이언트 인터랙션: 배우자 공유(Web Share + 클립보드 폴백),
                  #   FAQ 아코디언, 확정 전 안내 <dialog>, 모바일 고정 공유 바
  globals.css     # 웜 아이보리/로즈우드 토큰, 한글 타이포그래피(keep-all),
                  #   종이 질감(인라인 SVG 노이즈), 쌍원 모티프 스타일
scripts/smoke.mjs # 전환/프라이버시/공유/FAQ 문구 정합성 검증
DESIGN.md         # 디자인 계약(레지스터, 색, 타이포, 모티프, 금지 패턴)
DESIGN-TOKENS.json# 디자인 토큰 원천
```

## 핵심 동작

- **배우자에게 보내기**: `navigator.share` 지원 시 Web Share API, 미지원·실패 시 공유 문구+URL 클립보드 복사, 복사마저 불가한 환경엔 직접 복사 텍스트영역 폴백. 결과는 `role="status"`로 즉시 안내.
- **모바일 고정 CTA**: 820px 미만에서 하단 안전영역을 고려한 고정 공유 바.
- **FAQ**: 네이티브 버튼 + `aria-expanded`/`region` 키보드 아코디언. 기혼 부부 대상, 통역, 프라이버시, 워크숍-vs-치료, "일정·장소·참가비는 확정 후 안내" 포함.
- **확정 전 안내 다이얼로그**: 문의/신청 CTA는 등록을 받는 척하지 않고, 네이티브 `<dialog>`로 "등록·결제·개인정보 수집 없음, 확정 후 안내"를 솔직하게 고지.

## 정직성 원칙 (공개 전까지)

날짜·장소·참가비·식사/숙박·환불 정책·연락처·트레이너 공식 바이오·GAP 로고 사용권은 PRD 상 미확정 항목이므로 이 사이트 어디에도 사실처럼 적지 않는다. 해외 참가자 후기는 "GAP Community 공개 자료 기반 의역"으로 명시한다. 애널리틱스/결제/수집 양식 없음.
