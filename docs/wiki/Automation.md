# 문서와 작업 자동화

## Projects

- 연결 보드: https://github.com/users/DongEun02/projects/2
- 이슈 생성·재열기·종료, `dev` 대상 PR 생성·재열기·리뷰 준비·초안 전환·종료 이벤트에 반응합니다.
- 열린 이슈·초안 PR은 `Todo`, 열린 일반 PR은 `In Progress`, 종료된 이슈·PR은 `Done`으로 설정합니다.
- `Done`은 종료 상태를 의미합니다. 병합 없이 닫힌 PR·완료하지 않기로 한 이슈도 포함됩니다.
- 이슈에 연결된 PR을 병합했다고 이 자동화가 이슈까지 닫지는 않습니다. `dev`는 기본 브랜치가 아니므로 이슈 종료 여부를 따로 확인합니다.
- 새 이벤트를 대상으로 하며 기존 항목을 일괄 등록하지는 않습니다. 수동으로 지정한 Status는 이후 대상 이벤트 때 갱신됩니다.

## Wiki

- `docs/wiki/`의 문서 변경이 `dev`에 들어오면 Wiki에 반영합니다. 운영 배포 상태를 뜻하지 않습니다.
- `Home.md`를 포함한 영문·숫자·하이픈·밑줄 이름의 Markdown 파일만 사용하고 폴더는 중첩하지 않습니다.
- Wiki의 관리 이력 파일에 등록된 문서만 원본 삭제 시 제거합니다. 자동화가 관리하지 않는 다른 페이지는 보존합니다.
- 같은 이름의 페이지는 최초 동기화부터 원본으로 갱신됩니다. Wiki 직접 편집 대신 원본을 PR로 변경합니다.
- 페이지 링크는 이 Wiki의 전체 URL을 사용합니다. `docs/agent-guides/`는 게시하지 않습니다.

## 활성화 상태

워크플로 파일을 저장소에 반영하고 인증을 설정해야 동작합니다. 로컬 파일 생성만으로 활성화되지 않습니다.
설정과 검증 절차는 저장소의 `docs/agent-guides/github-automation.md`를 따릅니다.

## 공식 자료

- [Projects 자동화](https://docs.github.com/en/issues/planning-and-tracking-with-projects/automating-your-project/automating-projects-using-actions)
- [Wiki Git 저장소](https://docs.github.com/en/communities/documenting-your-project-with-wikis/adding-or-editing-wiki-pages)
