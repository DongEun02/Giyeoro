# 디자인 적용 기준

## 디자인 기준

- 기준 Figma: https://www.figma.com/design/JA0Um7FHWZIWp0CKKMTwES
- `01 Foundations`, `02 Components`, `03 Dashboard`, `04 Landing`의 확정된 시안을 우선 확인한다. 색상 비교 페이지의 다른 후보를 기본 테마로 사용하지 않는다.
- 기본 테마는 네이비 `#243B5A`, hover `#172A43`, soft `#F0F3F8`다. 구현에서는 토큰과 공통 컴포넌트를 사용한다.
- 프로젝트별 기여 리스트는 기존 카드와 PR 행을 유지하고 Merged·Open·Closed를 색상과 텍스트로 구분한다. PR 공유 페이지의 디자인 변경은 대시보드 작업 범위에서 제외한다.
- 대시보드의 공개 범위·미리보기·링크 복사는 기여 요약 영역에 통합한다. 별도 공유 사이드바로 분리하지 않는다.
- 랜딩의 계정·아바타·기여 데이터는 예시를 사용한다. 사용자의 실제 프로필과 기록을 홍보용 예시에 복사하지 않는다.
- 랜딩 하단 CTA는 흰 배경, 얇은 테두리의 둥근 박스, 네이비 버튼을 사용한다. 데스크톱·모바일에 함께 적용한다.
- Figma의 Noto Sans KR은 기존 Pretendard 부재에 따른 대체다. 코드 폰트 변경을 자동으로 결정하지 말고 적용할 폰트와 사용 가능 여부를 확인한다.
- 화면 구현 시 모바일, 로딩, 빈 목록, 오류, 키보드 조작과 포커스 상태를 함께 확인한다. Figma만 수정하라는 작업에서는 제품 코드를 변경하지 않는다.

## Emotion 전환 단계

- Figma Foundations의 색상·간격·모서리·타이포그래피는 `apps/web/src/styles/theme.ts`가 기준이다. Emotion의 `padding`·`margin`·`gap`에는 `theme.spacing.px24`처럼 대응하는 간격 토큰을 사용한다. 기존 프로젝트 리스트를 유지하는 별도 간격은 `theme.projectList`에 둔다.
- `apps/web/src/app/EmotionRegistry.tsx`가 요청별 cache와 useServerInsertedHTML을 연결한다. Emotion 사용 컴포넌트는 Client Component로 작성한다.
- 앱 전체에 적용하는 기본 스타일은 `apps/web/src/styles/GlobalStyles.tsx`에 두고 Emotion 테마 안에서 한 번 렌더링한다.
- 랜딩과 공통 헤더·푸터에 Emotion을 적용했다. 공용 버튼·아이콘·브랜드는 `apps/web/src/shared/ui/`에, 헤더·푸터와 헤더의 계정 컨트롤은 `apps/web/src/shared/layout/`에 둔다. 화면 전용 컴포넌트와 스타일 파일은 해당 화면 폴더에 함께 둔다. 랜딩은 `apps/web/src/views/landing/`, 기여 화면은 `apps/web/src/views/contributions/`를 사용한다. 포트폴리오·공유 화면의 기존 배치는 `PortfolioPage.styles.ts`, 개인정보 화면은 `PrivacyPage.styles.ts`에서 관리한다.
- Figma의 Noto Sans KR은 테마에 기록했지만 웹폰트 로딩·기존 화면 폰트 변경은 이번 작업 범위에 넣지 않았다.
