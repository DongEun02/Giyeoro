# 개발 안내

## 로컬 실행 · 현재 Next.js 프로젝트

```bash
npm ci
cp apps/web/.env.example apps/web/.env.local
npm run dev
```

명령은 저장소 루트에서 실행합니다. Node.js와 개발용 PostgreSQL 연결이 필요합니다. `apps/web/.env.local`에 DB 연결, GitHub OAuth·API, 세션 서명, APP_URL 설정을 넣습니다. 값은 저장소나 Wiki에 올리지 않습니다.
로컬 주소는 `http://127.0.0.1:5173`, OAuth callback은 `/api/auth/github/callback`입니다.
DB 초기 설정이 필요한 경우에만 실제 대상이 개발 DB인지 확인하고 마이그레이션을 수행합니다.

## NestJS 로컬 실행

저장소 루트에서 `npm run dev:api`로 시작합니다. 기본 주소는 `http://127.0.0.1:3001`이며 `GET /health`로 서버 응답을 확인할 수 있습니다. 빌드한 서버는 `npm run build:api` 후 `npm run start:api`로 실행합니다.

## 브랜치와 PR

```text
feat/* · fix/* · refactor/* · chore/*
                    ↓ PR
                   dev
                    ↓ 검증 후 운영 반영
                   main
```

`codex/` 접두사는 사용하지 않습니다. 이슈에는 목적·범위·완료 조건·검증 계획을, PR에는 변경 전후 동작·검증 결과·남은 문제를 기록합니다.

## 현재 검증 명령

| 명령 | 역할 |
| --- | --- |
| `npm test` | 기존 Node 테스트 실행 |
| `npm run typecheck` | 타입 검사 |
| `npm run build` | 타입 검사와 Next.js 빌드 |
| `npm run preview` | 빌드 결과 미리보기 |

## 목표 테스트 체계

| 계층 | 도구 | 검증 대상 |
| --- | --- | --- |
| 단위 | Jest | 판별·변환·입력 검증·서비스 규칙 |
| 컴포넌트 통합 | Jest + RTL | 필터·공개 범위·숨김·복구·오류·재시도 |
| E2E | Playwright | 브라우저 → API → 개발 DB의 핵심 여정 |

도구 설정은 완료했지만 새 테스트 코드는 컴포넌트 개편 후 작성합니다. 기존 회귀 시나리오를 유지하며 이전합니다.
사용자 관점의 결과를 검증하고 운영 DB에 쓰지 않습니다. `npm run start`로 Next.js 프로덕션 서버를 실행합니다.
