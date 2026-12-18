import type { WorkspaceItem } from "../../services/userWorkspace";

export type RepositoryGroup = {
  repo: string;
  items: WorkspaceItem[];
  mergedCount: number;
  openCount: number;
  closedCount: number;
  additions: number;
  deletions: number;
  changedFiles: number;
  repositoryStars: number;
  avatarUrl: string;
  languageTags: string[];
  lastUpdatedAt: string;
};

export type PullRequestFilter = "all" | "merged" | "open" | "closed";

export const pullRequestState = (item: WorkspaceItem) => {
  if (item.data?.merged === true) return "Merged";
  if (item.data?.state === "closed") return "Closed";
  if (item.data?.state === "open") return "Open";
  return item.data?.closedAt ? "Closed" : "Open";
};

export const groupPullRequests = (items: Record<string, WorkspaceItem>, filter: PullRequestFilter = "all"): RepositoryGroup[] => {
  const groups = new Map<string, WorkspaceItem[]>();
  Object.values(items).forEach(item => {
    if (item.kind !== "pull_request") return;
    if (Number(item.data?.repositoryStars || 0) < 50) return;
    if (filter !== "all" && pullRequestState(item).toLowerCase() !== filter) return;
    const group = groups.get(item.repo) || [];
    group.push(item);
    groups.set(item.repo, group);
  });
  return Array.from(groups, ([repo, pullRequests]) => {
    const sorted = [...pullRequests].sort((a, b) => new Date(b.data?.mergedAt || b.updatedAt).getTime() - new Date(a.data?.mergedAt || a.updatedAt).getTime());
    return {
      repo,
      items: sorted,
      mergedCount: sorted.filter(item => item.data?.merged === true).length,
      openCount: sorted.filter(item => pullRequestState(item) === "Open").length,
      closedCount: sorted.filter(item => pullRequestState(item) === "Closed").length,
      additions: sorted.reduce((sum, item) => sum + Number(item.data?.additions || 0), 0),
      deletions: sorted.reduce((sum, item) => sum + Number(item.data?.deletions || 0), 0),
      changedFiles: sorted.reduce((sum, item) => sum + Number(item.data?.changedFiles || 0), 0),
      repositoryStars: Math.max(...sorted.map(item => Number(item.data?.repositoryStars || 0))),
      avatarUrl: String(sorted[0]?.data?.repositoryAvatarUrl || ""),
      languageTags: Array.from(new Set(sorted.flatMap(item => item.languageTags))).slice(0, 3),
      lastUpdatedAt: String(sorted[0]?.data?.mergedAt || sorted[0]?.updatedAt || "")
    };
  }).sort((a, b) => (
    b.repositoryStars - a.repositoryStars
    || new Date(b.lastUpdatedAt).getTime() - new Date(a.lastUpdatedAt).getTime()
  ));
};

export function getStatusFilters(repositories: RepositoryGroup[]) {
  const mergedCount = repositories.reduce((sum, repo) => sum + repo.mergedCount, 0);
  const openCount = repositories.reduce((sum, repo) => sum + repo.openCount, 0);
  const closedCount = repositories.reduce((sum, repo) => sum + repo.closedCount, 0);
  const filters: { value: PullRequestFilter; label: string; count: number }[] = [
    { value: "all", label: "전체", count: mergedCount + openCount + closedCount },
    { value: "merged", label: "병합됨", count: mergedCount },
    { value: "open", label: "진행 중", count: openCount },
    { value: "closed", label: "닫힘", count: closedCount }
  ];
  return filters;
}
