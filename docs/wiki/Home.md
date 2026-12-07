# 기여로 · Engineering Wiki

**흩어진 오픈소스 기여를, 하나의 포트폴리오로.**

GitHub의 공개 PR을 프로젝트별로 모으고 공유하는 서비스입니다.
이곳에는 구조와 데이터 계약, 기술 선택의 이유와 개발 방법을 기록합니다.

[서비스](https://giyeoro.vercel.app) · [저장소](https://github.com/DongEun02/Giyeoro) · [작업 보드](https://github.com/users/DongEun02/projects/2) · [Figma](https://www.figma.com/design/JA0Um7FHWZIWp0CKKMTwES)

---

## 처음 읽는다면

| 문서 | 읽을 내용 |
| --- | --- |
| [01 · 아키텍처](https://github.com/DongEun02/Giyeoro/wiki/Architecture) | 현재 구조와 Next.js·NestJS 전환 방향 |
| [02 · 데이터와 API](https://github.com/DongEun02/Giyeoro/wiki/Data-and-API) | DB·인증·공유 링크의 보존 기준 |
| [03 · 개발 안내](https://github.com/DongEun02/Giyeoro/wiki/Development) | 로컬 실행, 브랜치와 테스트 전략 |
| [04 · 기술 결정](https://github.com/DongEun02/Giyeoro/wiki/Decisions) | 무엇을 선택했고 왜 선택했는지 |
| [05 · 작업 자동화](https://github.com/DongEun02/Giyeoro/wiki/Automation) | Projects 상태 관리와 Wiki 동기화 |

## 현재와 목표

| 영역 | 현재 구현 | 전환 목표 |
| --- | --- | --- |
| 화면 | Next.js App Router (기본 구조) | 데이터 SSR · Emotion 리디자인 |
| 백엔드 | Route Handlers + 기존 서버 로직 | NestJS · 별도 서버 · Docker |
| 데이터 | Neon PostgreSQL | 기존 DB와 데이터 유지 |
| 테스트 | 기존 Node 테스트 + 도구 설정 | 새 화면에 Jest · RTL · Playwright 적용 |

> 목표 구성은 구현 완료를 뜻하지 않습니다. Wiki는 `dev`의 개발 문서를 반영하므로 운영 서비스와 다를 수 있습니다.

## 이번 전환의 기준

- **보존:** 기존 계정, 기여 목록, 숨김 기록, 동기화 상태와 공유 스냅샷
- **개편:** 랜딩과 대시보드 상단, 프론트·백엔드 구조와 배포 방식
- **유지:** 기존 프로젝트별 기여 리스트와 PR 공유 페이지 디자인
- **첫 구현:** 로그인 사용자의 저장된 기여 목록을 새 API와 화면에서 표시

## 문서 운영

문서 원본은 `docs/wiki/`입니다. 작업 브랜치에서 수정하고 PR을 `dev`에 병합하면 Wiki로 반영됩니다.
자동 관리 페이지를 Wiki에서 직접 수정하면 다음 동기화 때 원본으로 덮어씁니다.
할 일은 Issues와 Projects에, 결정과 사용법은 Wiki에 남깁니다.
