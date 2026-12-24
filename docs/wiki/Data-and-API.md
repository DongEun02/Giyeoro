# 데이터와 API · 현재 구현

## 데이터 모델

| 테이블 | 역할 | 식별자 |
| --- | --- | --- |
| `users` | GitHub 프로필과 동기화 시각·건수·커서 | `github_id` |
| `workspace_items` | 저장한 이슈·번역·PR | `(user_id, item_id)` |
| `workspace_ignored_items` | 숨긴 PR | `(user_id, item_id)` |
| `public_portfolio_snapshots` | 생성 시점의 공유본 | `snapshot_id` |
| `repository_catalog` | 추천용 저장소 메타데이터 | `full_name` |

작업·숨김·공유본은 `users.github_id`를 참조합니다. PR 상세는 `workspace_items.data` JSONB에 있습니다.
작업 상태인 `status`와 PR 상태는 별개이며 병합 여부는 `data.merged` 등 기존 규칙을 따릅니다.

## 기여 기능의 주요 API

| 경로 | 메서드 | 역할 |
| --- | --- | --- |
| `/api/auth/github` | GET | OAuth 시작 |
| `/api/auth/github/callback` | GET | OAuth callback |
| `/api/auth/session` | GET | 세션 확인 |
| `/api/auth/logout` | POST | 로그아웃 |
| `/api/workspace` | GET·POST·PUT·PATCH·DELETE | 조회·병합 저장·개별 저장·상태 변경·숨김 |
| `/api/workspace?operation=sync-pull-requests` | GET·POST·PATCH | 숨김 목록·동기화·복구 |
| `/api/workspace?operation=pull-request` | GET | 개별 PR 조회 |
| `/api/workspace?operation=portfolio` | GET | 로그인한 본인의 미리보기 |
| `/api/workspace?operation=portfolio-snapshot` | POST·GET | 공유본 생성·조회 |

`WORKSPACE_API_URL`을 설정하면 `operation`이 없는 `GET /api/workspace`만 NestJS의 `GET /workspace`로 전달됩니다. NestJS는 기존 세션 쿠키를 검증하고 같은 목록 응답 형식을 사용합니다.

Route Handler와 서버 서비스 구현은 각각 `apps/web/src/app/api/`와 `apps/web/server/`에서 확인합니다.

## 보존할 계약

- 인증은 서명된 `giyeoro_session` 쿠키입니다. 이전 시 서명 키·형식·유효기간·도메인·callback을 함께 검토합니다.
- 사용자 식별은 GitHub ID를 유지하고 다른 사용자의 작업에 접근하지 못하게 합니다.
- 숨기기는 PR을 숨김 테이블로 옮깁니다. 복구와 이후 동기화에도 숨김 상태를 보존합니다.
- 미리보기는 로그인한 본인만, 외부 사용자는 `/share/:snapshotId` 공유본을 비로그인으로 조회합니다.
- 공유본은 이후 동기화·숨김에도 생성 당시 내용을 유지합니다. 기존 ID·JSON 구조를 보존합니다.
- 공개할 상태 선택은 현재 브라우저 localStorage에 있습니다.
- 목록 조회에서도 사용자 정보를 갱신하는 현재 동작이 있습니다. 이전 시 조회·쓰기 경계를 확인합니다.

스키마는 `database/migrations/`, 라우팅은 `apps/web/server/workspaceApiService.ts`가 기준입니다.
