import { useMemo } from "react";
import type { WorkspaceItem } from "../../services/userWorkspace";
import type { AuthUser } from "../../services/auth";
import type { ContributionSync, RepositoryVisibility } from "./useContributionWorkspace";
import { DashboardHeading } from "./Dashboard.styles";
import { ContributionSyncBanner } from "./ContributionSyncBanner";
import { PortfolioSummaryCard } from "./PortfolioSummaryCard";
import { ContributionProjectList } from "./ContributionProjectList";
import { groupPullRequests } from "./contributionProjects";

type ContributionDashboardProps = {
  user: AuthUser;
  items: Record<string, WorkspaceItem>;
  sync: ContributionSync;
  visibility: RepositoryVisibility;
};

export function ContributionDashboard({ user, items, sync, visibility }: ContributionDashboardProps) {
  const repositories = useMemo(() => groupPullRequests(items), [items]);
  const savedPullRequestCount = Object.values(items).filter(item => item.kind === "pull_request").length;

  return (
    <>
      <DashboardHeading>
        <span>MY CONTRIBUTIONS</span>
        <h1>내 오픈소스 기여</h1>
        <p>프로젝트별 기여를 관리하고, 보여줄 기록을 선택하세요.</p>
      </DashboardHeading>
      <ContributionSyncBanner sync={sync} savedPullRequestCount={savedPullRequestCount} />
      <PortfolioSummaryCard key={user.login} user={user} repositories={repositories} />
      <ContributionProjectList items={items} repositories={repositories} visibility={visibility} onPullRequestSync={sync.run} />
    </>
  );
}
