# DB와 기존 기능 호환성

## DB와 호환성 보존

- 보존 대상은 `users`, `workspace_items`, `workspace_ignored_items`, `public_portfolio_snapshots`, `repository_catalog`와 기존 데이터다.
- `users.github_id`, 기여·숨김 기록의 `(user_id, item_id)`, 스냅샷 ID와 참조 관계를 유지한다. PR의 `data` JSONB 구조와 상태 판별도 호환성을 확인한다.
- `workspace_items.status`의 작업 상태와 PR의 병합·열림·닫힘 상태는 다르다. 병합 여부는 `data.merged` 등 기존 규칙을 따른다.
- 프로젝트 숨기기·복구는 두 workspace 테이블에 걸친 동작이다. 표시만 바꾸는 기능으로 단순화하지 않는다.
- `/share/:snapshotId`는 생성 시점의 데이터를 보관하는 공유본이다. 기존 링크와 JSON 형식을 유지하고 이후 동기화·숨김 변경이 과거 공유본을 바꾸지 않도록 한다.
- 기존 로그인과 쿠키 발급은 Next.js가 담당한다. 기여 목록을 NestJS로 전달할 때는 `giyeoro_session` 쿠키만 보내고, NestJS가 같은 `AUTH_SESSION_SECRET`으로 검증한다. 두 서버가 같은 DB를 사용하며, 목록 조회의 사용자 프로필 upsert와 `{ items: [...] }` 응답을 유지한다.
- 공개할 PR 상태 선택은 현재 브라우저 `localStorage`에 있다. DB에 저장돼 있다고 가정하지 않는다.
- 조회 목적의 DB 점검은 읽기 전용으로 수행한다. 사용자 데이터와 비밀 값을 로그나 응답에 불필요하게 출력하지 않는다.
- 개발·테스트의 쓰기는 분리된 개발 DB 또는 Neon 브랜치를 사용한다. 환경변수 파일 이름만으로 운영·개발을 판단하지 말고 실제 대상 환경을 확인한다.
- 운영 DB 초기화, 테이블 삭제, 데이터 재생성, 자동 스키마 동기화를 수행하지 않는다. Nest ORM의 `synchronize: true` 같은 자동 변경 옵션을 사용하지 않는다.
- 스키마 변경이 필요하면 호환 가능한 추가 변경부터 설계하고 데이터 이전·검증·복구 방법을 마련한다. 운영 적용은 사용자 요청 범위를 확인한다.
- `db:migrate`, `db:recover-prs -- --apply`, `db:sync-catalog`는 DB를 변경할 수 있다. 일반 빌드·검증 과정에 넣지 않는다. 현재 마이그레이션 스크립트는 모든 SQL 파일을 순차 실행하므로 단순 상태 확인용으로 실행하지 않는다.
