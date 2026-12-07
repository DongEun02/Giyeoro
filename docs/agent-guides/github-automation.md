# GitHub Projects·Wiki 자동화 설정

## 준비된 구성

- `.github/workflows/project-sync.yml`: Projects 2번에 이슈·dev PR 추가 및 상태 동기화
- `.github/workflows/wiki-sync.yml`: dev의 `docs/wiki/`를 Wiki에 게시
- `scripts/sync-wiki.py`: 관리한 페이지만 동기화·삭제하고 그 외 Wiki 페이지 보존
- 게시 원본과 동작 정책: `docs/wiki/`

## 최초 활성화

1. Projects https://github.com/users/DongEun02/projects/2 에 `Status` 필드와 `Todo`, `In Progress`, `Done` 옵션이 있는지 확인한다.
2. GitHub에서 Wiki의 첫 페이지를 한 번 저장한다. 빈 Wiki는 Git clone이 불가능하다. 초기 `Home`은 게시 원본으로 갱신된다.
3. 저장소 Settings → Secrets and variables → Actions에 아래 secrets를 등록한다. 토큰 값은 채팅·파일·로그에 넣지 않는다.
4. 워크플로와 문서를 작업 PR로 `dev`에 반영한다. 이슈 이벤트와 `pull_request_target` 자동화, 수동 실행 메뉴를 사용하려면 워크플로가 GitHub 기본 브랜치에도 존재해야 한다. 현재 기본 브랜치가 `main`이면 검토된 자동화 파일을 운영 정책에 맞춰 반영하는 단계가 별도로 필요하다. 기본 브랜치를 임의로 바꾸지 않는다.
5. dev 문서 push로 Wiki를 검증한다. 수동 실행은 기본 브랜치에 워크플로가 반영된 후 Actions → Sync Wiki → Run workflow에서 `dev`를 선택한다.
6. 테스트 이슈의 생성·종료·재열기로 보드 등록과 상태 변화를 확인한다. dev 대상 테스트 PR도 초안·리뷰 준비·종료 전환을 확인한다.

| Secret | 권한과 용도 |
| --- | --- |
| `PROJECT_TOKEN` | 개인 Projects용 classic PAT의 `project` scope. 공개 이슈·PR을 읽어 보드 항목과 필드를 수정한다. 비공개 저장소까지 사용할 경우 그 저장소 접근 권한도 필요하다. |
| `WIKI_TOKEN` | Wiki Git 저장소에 push 가능한 인증 토큰. 현재 공개 저장소의 경우 classic PAT의 `public_repo` scope를 사용할 수 있다. |

- 토큰은 필요한 범위로 발급하고 만료일을 정한다. 만료·폐기 시 해당 Secret을 교체한다. 현재 CLI 인증이나 플러그인 연결에 있는 권한이 Actions로 자동 전달되지는 않는다.
- `GITHUB_TOKEN`만으로 개인 Projects를 관리할 수 없다. 조직 Projects로 옮기면 GitHub App 인증도 검토한다.
- 토큰 미등록은 경고 후 동기화를 건너뛴다. 성공 표시만 보지 말고 실제 게시·보드 상태와 step 출력을 확인한다. 잘못된 권한·보드 상태 이름·미생성 Wiki는 실패로 처리한다.

## 안전한 변경과 검증

- Projects는 `pull_request_target`을 사용하므로 PR 코드 checkout·실행을 추가하지 않는다. 제목·본문을 shell 코드에 삽입하지 않는다.
- Wiki 게시에는 검토된 dev 문서만 사용한다. PR 이벤트에서 Wiki를 게시하거나 운영 DB에 연결하지 않는다.
- 로컬 검증: `python3 -m unittest discover -s scripts -p 'test_sync_wiki.py'`와 `node --test .github/scripts/project-sync.test.cjs`.
- 이 두 검증은 자동화 스크립트의 로컬 동작만 확인한다. 실제 GitHub 권한·이벤트·push 검증을 대체하지 않는다.
- 테스트 스택 Jest·RTL·Playwright는 제품 테스트의 목표다. 이 자동화의 Python 파일은 표준 `unittest`, 현재 Node 환경의 워크플로 검증은 내장 테스트 러너로 검증한다.
- 원격 Wiki에서 직접 바뀐 같은 이름의 문서는 덮어쓴다. 동시 원격 변경으로 push가 거부되면 강제 push하지 않고 원격 내용을 확인한 뒤 재실행한다.
- 기존 Wiki가 있다면 첫 게시 전에 덮어쓸 페이지를 확인한다. 원본 삭제는 이전 관리 목록에 기록된 페이지만 삭제한다.

## 참고

- https://docs.github.com/en/issues/planning-and-tracking-with-projects/automating-your-project/automating-projects-using-actions
- https://docs.github.com/en/communities/documenting-your-project-with-wikis/adding-or-editing-wiki-pages
