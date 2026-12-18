import { Icons } from "../../shared/ui/Icons";
import { ActionLink } from "../../shared/ui/Action";
import { DashboardNotice } from "./Dashboard.styles";
import { getGithubLoginUrl } from "../../services/auth";

export function ContributionLoginGate({ loading }: { loading: boolean }) {
  if (loading) {
    return <DashboardNotice role="status">GitHub 로그인 상태를 확인하고 있습니다.</DashboardNotice>;
  }

  return (
    <DashboardNotice as="section" aria-labelledby="contribution-login-heading">
      <h1 id="contribution-login-heading">GitHub에 흩어진 PR을 한곳에 모아보세요</h1>
      <p>로그인하면 공개된 외부 프로젝트의 PR을 자동으로 가져와 프로젝트별로 정리합니다. 비공개 저장소 권한은 요청하지 않습니다.</p>
      <ActionLink href={getGithubLoginUrl("/contributions")}>
        <Icons.Github /> GitHub로 로그인
      </ActionLink>
    </DashboardNotice>
  );
}
