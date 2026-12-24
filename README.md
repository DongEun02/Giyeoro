# 기여로

기여로는 여러 GitHub 저장소에 흩어진 공개 Pull Request를 프로젝트별로 모아 보여주고, 병합된 기여를 포트폴리오 링크로 공유하는 서비스입니다.

## 현재 제공하는 기능

- **GitHub 로그인**: `read:user` 권한으로 프로필을 확인합니다. 비공개 저장소 접근 권한은 요청하지 않습니다.
- **PR 동기화**: 로그인한 사용자가 작성한 공개 외부 저장소의 열린 PR과 병합된 PR을 가져옵니다. 저장소는 스타 50개 이상이며 보관 또는 비활성화 상태가 아니어야 합니다. 이미 가져온 PR이 닫히면 동기화 때 상태를 갱신합니다.
- **프로젝트별 대시보드**: PR을 저장소별로 묶고 병합·진행 중인 PR 수, 변경 파일과 코드 증감량을 보여줍니다. 프로젝트 전체를 숨기거나 다시 표시할 수 있습니다.
- **공개 포트폴리오**: `/portfolio/:login`에서 숨기지 않은 병합 PR만 읽기 전용으로 보여줍니다. 이 페이지는 동기화와 공개 설정에 따라 바뀝니다.
- **공유본 링크**: 마이페이지의 **포트폴리오 공유** 버튼은 현재 공개 포트폴리오를 저장하고 `/share/:snapshotId` 링크를 복사합니다. 공유본은 생성 시점의 내용으로 유지되므로 이후 PR을 동기화하거나 프로젝트를 숨겨도 기존 공유본에는 반영되지 않습니다. 변경된 내용을 공유하려면 새 링크를 만드세요.

마이페이지에 들어가면 동기화를 확인하며, 최근 PR은 마지막 조회 후 24시간이 지났을 때 GitHub를 다시 조회합니다. **지금 동기화** 버튼으로 즉시 갱신할 수 있습니다. 최근 업데이트된 PR 최대 300개를 확인하면서, 과거 PR은 생성일순으로 한 번에 100개씩 자동으로 끝까지 확인합니다. 페이지를 떠나거나 요청이 실패하면 중단하고, 다음 방문이나 **다시 시도**에서 저장된 위치부터 이어갑니다.

## 사용 방법

1. 홈에서 **GitHub로 시작하기**를 눌러 로그인합니다.
2. **내 기여**(`/contributions`)에서 동기화 결과와 프로젝트별 PR을 확인하고, 전체·병합됨·진행 중·닫힘 상태로 필터링합니다. 기존 `/mypage` 주소는 새 경로로 이동합니다.
3. 공개 목록에서 제외할 프로젝트는 **프로젝트 숨기기**를 누릅니다. **숨긴 프로젝트**에서 다시 표시할 수 있습니다.
4. **공개 페이지 미리보기**로 현재 포트폴리오를 확인한 뒤 **포트폴리오 공유**로 공유본 링크를 만듭니다.

## 로컬 실행

Next.js App Router 앱은 `apps/web`에 있습니다. 명령은 저장소 루트에서 실행합니다. Node.js 20.9 이상과 PostgreSQL 데이터베이스가 필요합니다. GitHub OAuth 앱의 callback URL은 `http://127.0.0.1:5173/api/auth/github/callback`로 설정합니다.

```bash
npm ci
cp apps/web/.env.example apps/web/.env.local
```

`apps/web/.env.local`에 다음 값을 설정합니다. 기존 설치를 전환할 때는 루트에서 사용하던 `.env.local`과 `.env.development.local`의 설정을 해당 파일명으로 `apps/web`에 옮깁니다.

| 변수 | 용도 |
| --- | --- |
| `DATABASE_URL` | PostgreSQL 연결 문자열 |
| `DATABASE_URL_UNPOOLED` | 마이그레이션에 사용할 직접 연결 문자열. 없으면 `DATABASE_URL` 사용 |
| `GITHUB_OAUTH_CLIENT_ID` | GitHub OAuth 앱의 Client ID |
| `GITHUB_OAUTH_CLIENT_SECRET` | GitHub OAuth 앱의 Client secret |
| `AUTH_SESSION_SECRET` | 세션 서명용 비밀 값. 32자 이상 |
| `GITHUB_TOKEN` | 서버에서 공개 PR을 조회할 GitHub API 토큰 |
| `APP_URL` | 서비스 주소. 로컬에서는 `http://127.0.0.1:5173` |

```bash
npm run dev
```

브라우저에서 `http://127.0.0.1:5173`을 엽니다. `npm run build`로 타입 검사와 프로덕션 빌드를, `npm run start`로 프로덕션 서버를 실행합니다. `npm test`는 기존 Node 테스트와 Jest 단위 테스트를 실행합니다. 개발 DB 초기 설정이 필요한 경우에만 연결 대상을 확인하고 `npm run db:migrate`를 실행합니다.

## NestJS API 로컬 실행

저장소 루트에서 `npm ci`를 실행한 뒤 아래 명령으로 `apps/api`를 시작합니다. 로컬 개발에는 Node.js 24 LTS를 권장합니다.

```bash
npm run dev:api
curl http://127.0.0.1:3001/health
```

`GET /health`는 `200 OK`와 `{"status":"ok"}`를 반환합니다. 기본 주소는 `127.0.0.1:3001`이며, 실행 환경에서 `HOST`와 `PORT`를 지정할 수 있습니다. 빌드한 서버는 `npm run build:api` 후 `npm run start:api`로 실행합니다. GitHub 로그인과 세션 발급은 Next.js가 담당합니다.

### 기여 목록 연결

1. `apps/api/.env.example`을 `apps/api/.env.local`로 복사하고, `DATABASE_URL`에 웹 앱과 같은 개발 DB를, `AUTH_SESSION_SECRET`에 웹 앱과 같은 세션 서명 값을 설정합니다.
2. `apps/web/.env.local`에 `WORKSPACE_API_URL=http://127.0.0.1:3001`을 추가합니다.
3. 저장소 루트에서 API를 `npm run dev:api -- --env-file .env.local`로 시작하고, 다른 터미널에서 웹을 `npm run dev`로 실행합니다.

`WORKSPACE_API_URL`은 서버에서만 사용합니다. 설정하면 `operation`이 없는 `GET /api/workspace`를 NestJS의 `GET /workspace`로 전달합니다. 변수가 비어 있으면 기존 Next.js 핸들러를 사용합니다. 원격 NestJS 주소에는 HTTPS를 사용합니다. 첫 화면은 평소 목록 GET을 사용하고, 브라우저에 이전할 기여 기록이 있을 때는 기존 POST로 가져옵니다.

## 누락된 기여 복구

이전 숨김 해제 오류로 사라진 PR은 계정별로 복구할 수 있습니다. 실행 전 환경 변수의 DB가 복구 대상 환경인지 확인합니다.

```bash
npm run db:recover-prs -- --login GitHub아이디
npm run db:recover-prs -- --login GitHub아이디 --apply
```

첫 명령은 GitHub 전체 PR 이력을 조회해 복구 대상만 출력합니다. `--apply`를 붙이면 기존 데이터와 현재 숨긴 프로젝트를 제외한 누락분을 저장합니다. 복구에는 병합 없이 닫힌 PR도 포함하며 공개 외부 저장소·작성자·스타 50개 기준을 적용합니다. 기존 PR과 숨김 기록, 동기화 커서는 변경하지 않습니다.

## 데이터와 공개 범위

GitHub 프로필, 동기화한 공개 PR, 숨긴 프로젝트와 동기화 상태는 계정별로 데이터베이스에 저장됩니다. 로그인 전 브라우저에 저장된 작업 목록이 있으면 로그인 후 계정으로 옮깁니다. 공개 포트폴리오와 공유본은 로그인 없이 볼 수 있으며 방문자에게 편집 권한을 제공하지 않습니다.

## App Router 전환과 스타일

페이지·레이아웃·API는 `apps/web/src/app/`, 현재 화면은 `apps/web/src/views/`에 있습니다. Nest 이전까지 인증·기여 API는 기존 서버 서비스를 Route Handler에서 재사용합니다. 이전 이슈·번역 화면용 API는 포함하지 않습니다.
페이지 메타데이터는 서버에서 생성하지만 로그인한 기여 데이터 조회는 아직 클라이언트 방식입니다. DB와 공유 링크의 데이터 계약은 변경하지 않습니다.

화면 스타일은 Figma 기반 Emotion 테마와 SSR 레지스트리를 사용합니다. 화면 전용 스타일은 화면 컴포넌트 옆에 둡니다.

### 테스트 도구

- 단위: Jest (`npm run test:unit`, `apps/web/tests/unit/`)
- 컴포넌트: Jest + RTL (`npm run test:components`, `apps/web/tests/components/`)
- E2E: Playwright (`npm run test:e2e`, `apps/web/tests/e2e/`)

`npm test`에는 기존 Node 테스트와 기여 목록 전달을 검증하는 Jest 단위 테스트가 포함됩니다. 컴포넌트·E2E는 테스트 대상 파일이 없으면 No tests found가 나올 수 있습니다. Playwright 브라우저가 없다면 `npx playwright install chromium`으로 설치합니다.

## Vercel 배포 설정

이 구조가 배포되는 브랜치에 반영되면 Vercel 프로젝트의 Root Directory를 `apps/web`으로 설정합니다. 프로젝트의 `vercel.json`은 `apps/web`에 있고, npm workspace의 lockfile은 저장소 루트에 있습니다.

### GA 환경변수 변경

Next.js에서는 `VITE_GA_MEASUREMENT_ID` 대신 `NEXT_PUBLIC_GA_MEASUREMENT_ID`를 사용합니다. GA를 유지하려면 Vercel의 Production 환경에 Config로 등록한 뒤 배포하세요. 클라이언트 공개 값이며 비밀 키를 넣지 않습니다.
