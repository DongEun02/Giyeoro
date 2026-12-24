# 현재 구조와 전환 계획

## 현재 코드 구조

| 경로 | 역할 |
| --- | --- |
| `apps/web/src/app/` | Next.js App Router 페이지·레이아웃·공통 클라이언트 셸·API Route Handlers |
| `apps/web/src/views/` | 랜딩·대시보드·포트폴리오·개인정보 화면과 해당 화면의 전용 스타일 |
| `apps/web/src/shared/ui/` | 여러 화면에서 사용하는 공용 UI |
| `apps/web/src/shared/layout/` | 앱 공통 헤더·푸터와 레이아웃 구성 요소 |
| `apps/web/src/styles/` | Figma 기반 Emotion 테마·타입과 전역 스타일 |
| `apps/web/server/routeAdapter.ts` | Nest 이전까지 기존 Node 핸들러를 Web Request/Response에 연결하는 임시 어댑터 |
| `apps/web/server/` | 인증, DB 접근, GitHub 연동과 서버 서비스 |
| `apps/web/shared/` | 프론트·서버가 공유하는 타입과 규칙 |
| `apps/api/src/` | NestJS 서버 진입점, `GET /health`와 기여 목록 `GET /workspace` |
| `packages/workspace/` | 웹·API가 공유하는 세션 검증, 기여 목록 쿼리와 사용자 프로필 갱신 |
| `database/migrations/` | PostgreSQL SQL 마이그레이션 |
| `apps/web/scripts/` | DB 마이그레이션 실행, PR 복구, 저장소 카탈로그 관리 |
| 루트 `scripts/` | GitHub Wiki 동기화 자동화 |
| `apps/web/vercel.json` | Next.js 프레임워크 지정과 응답 헤더 |

- 루트 `package.json`은 `apps/web`, `apps/api`, `packages/workspace`를 npm workspace로 관리한다. lockfile은 루트에 둔다.
- NestJS는 로컬에서 `127.0.0.1:3001`로 기동하며, `GET /health`로 응답을 확인한다. Next.js에서 `WORKSPACE_API_URL`을 설정하면 `operation`이 없는 `GET /api/workspace`만 NestJS로 전달한다. URL이 비어 있으면 목록 GET은 기존 핸들러를 사용한다. 인증, 동기화, 숨김·복구, 공유는 기존 Route Handler에서 처리한다. 첫 목록 로딩은 GET으로 요청하고 브라우저에서 이전할 기록이 있을 때 기존 POST를 사용한다.
- 이 구조를 Vercel에 배포할 때 프로젝트의 Root Directory를 `apps/web`으로 설정한다.
- 현재 DB 접근은 Drizzle과 `pg`를 사용한다. 스키마는 SQL 마이그레이션과 실제 쿼리를 함께 확인한다.
- `/api/workspace`는 `operation` 파라미터로 기여 목록, 동기화, PR 조회, 포트폴리오 미리보기, 공유 스냅샷 기능을 분기한다.
- README와 코드의 설명이 다르면 실행 코드·테스트·실제 설정을 확인해 차이를 명시한다. 예를 들어 포트폴리오 미리보기와 비로그인 공유본 조회의 권한을 혼동하지 않는다.

## 목표 아키텍처와 전환 순서

- Next.js: 랜딩, 대시보드, 포트폴리오·공유 화면과 SSR. Vercel에 배포한다.
- NestJS: 인증·권한, 기여 조회, GitHub 동기화, 숨김·복구, 공유본 생성·조회 등 백엔드 기능을 담당한다.
- NestJS는 Docker 이미지로 만들고 별도 서버에서 실행한다. 서버 제공자, 도메인, 프록시, CI/CD 구성은 실제 결정과 설정을 확인한 뒤 문서화한다.
- 기존 Neon PostgreSQL은 유지한다. DB를 새로 만드는 것을 전환의 전제로 삼지 않는다.
- 첫 기능 단위인 기여 목록은 NestJS에 연결했다. 기존 화면에서 같은 URL을 호출하며, NestJS가 기존 쿠키를 검증하고 DB를 조회한다. 이 경로를 배포 환경에서 검증한 뒤 쓰기 기능으로 확장한다.
- 기존 서버 로직을 먼저 재사용하거나 분리한다. 프레임워크 전환과 무관한 비즈니스 규칙 변경을 같은 작업에 섞지 않는다.
- Next.js·NestJS·Docker 스크립트와 새 디렉터리는 실제로 추가된 뒤 이 문서에 반영한다. 아직 없는 명령이나 경로를 존재하는 것처럼 안내하지 않는다.

## App Router 1차 전환 범위

- React Router·Vite 진입점을 제거하고 기존 활성 URL을 App Router로 이전했다. 예전 이슈·번역 화면과 API 진입점은 이전하지 않았다. 미이전 API는 404다.
- 서버 메타데이터는 페이지에서 생성한다. 기여·포트폴리오 데이터는 현재 클라이언트 요청 방식이며 로그인 후 목록 데이터 SSR은 후속 작업이다.
- 인증·workspace API 경로, 세션 쿠키, 스냅샷·DB 계약은 유지한다. 기존 서버 서비스는 기능을 이전할 때 필요한 것부터 재사용한다.
- 1차 전환에서는 Emotion SSR 레지스트리와 테마를 구성했다. 후속 랜딩 작업에서 Tailwind와 레거시 전역 CSS를 제거했다.
- 기존 서버의 .js ESM import를 유지하기 위해 Webpack의 extensionAlias를 사용한다. 실행 명령에 --webpack을 명시했다.
