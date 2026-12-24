# 현재 구조와 전환 계획

## 현재 구현

- 화면: `apps/web`의 Next.js App Router
- 백엔드: Next.js Route Handlers와 기존 `apps/web/server/` 서비스
- NestJS: `apps/api`에서 `GET /health`와 기여 목록 조회 제공. 웹에 `WORKSPACE_API_URL`을 설정하면 목록 GET을 NestJS에 전달합니다.
- DB: Neon PostgreSQL, Drizzle과 pg
- 로그인: GitHub OAuth와 서명된 세션 쿠키
- 공유: 생성 시점의 포트폴리오를 JSONB 스냅샷으로 저장

## 목표 구조

- Next.js: 화면과 SSR, Vercel 배포
- NestJS: 인증, 기여 조회, PR 동기화, 숨김·복구, 공유 API
- 백엔드 배포: 별도 서버에서 NestJS Docker 컨테이너 실행
- DB: 기존 Neon과 사용자·기여·숨김·동기화·공유 데이터 보존
- 디자인: 확정된 네이비 Figma 시안 적용, 기존 기여 리스트·PR 공유 페이지 유지

Next.js 앱은 npm workspace의 `apps/web`에 있습니다. 이 구조를 배포할 때 Vercel 프로젝트의 Root Directory는 `apps/web`입니다. NestJS 서버는 로컬에서 실행할 수 있습니다. 서버 제공자·도메인·배포 파이프라인은 추후 결정합니다.
첫 전환 단위는 로그인한 사용자의 저장된 기여 목록을 새 API와 화면에서 표시하는 흐름입니다.

## 데이터 보존

`users`, `workspace_items`, `workspace_ignored_items`, `public_portfolio_snapshots`,
`repository_catalog`와 기존 식별자·데이터 계약을 유지합니다.
`/share/:snapshotId`는 이후 동기화나 숨김 변경에도 생성 당시 내용을 유지합니다.
개발·테스트 쓰기는 운영 DB에서 분리합니다.
