import { useMemo, useState } from "react";
import { Icons } from "../../shared/ui/Icons";
import { getRepoVisual } from "../../data/content";
import type { WorkspaceItem } from "../../services/userWorkspace";
import type { RepositoryVisibility } from "./useContributionWorkspace";
import { groupPullRequests, getStatusFilters, pullRequestState, type PullRequestFilter, type RepositoryGroup } from "./contributionProjects";
import { ContributionProjects } from "./ContributionProjects.styles";
import { ListHeading } from "./Dashboard.styles";

type ContributionProjectListProps = {
  items: Record<string, WorkspaceItem>;
  repositories: RepositoryGroup[];
  visibility: RepositoryVisibility;
  onPullRequestSync: () => void;
};

const contributionDateFormatter = new Intl.DateTimeFormat("ko-KR", {
  year: "numeric", month: "short", day: "numeric"
});

export function ContributionProjectList({
  items, repositories, visibility, onPullRequestSync
}: ContributionProjectListProps) {
  const { ignoredPullRequests, pendingRepository, hide, restore } = visibility;
  const [expandedRepos, setExpandedRepos] = useState<Set<string>>(() => new Set());
  const [statusFilter, setStatusFilter] = useState<PullRequestFilter>("all");
  const visibleRepositories = useMemo(
    () => statusFilter === "all" ? repositories : groupPullRequests(items, statusFilter),
    [items, repositories, statusFilter]
  );
  const ignoredRepositories = useMemo(() => {
    const counts = new Map<string, number>();
    ignoredPullRequests.forEach(item => counts.set(item.repo, (counts.get(item.repo) || 0) + 1));
    return Array.from(counts, ([repo, count]) => ({ repo, count }));
  }, [ignoredPullRequests]);
  const toggleExpanded = (repo: string) => setExpandedRepos(current => {
    const next = new Set(current);
    if (next.has(repo)) next.delete(repo); else next.add(repo);
    return next;
  });

  const statusFilters = getStatusFilters(repositories);

  return (
    <ContributionProjects aria-labelledby="projects-title">
      <ListHeading>
        <h2 id="projects-title">프로젝트별 기여</h2>
        <div className="contribution-status-filters" role="group" aria-label="PR 상태 필터">
          {statusFilters.map(option => (
            <button
              type="button"
              key={option.value}
              aria-pressed={statusFilter === option.value}
              onClick={() => { setStatusFilter(option.value); setExpandedRepos(new Set()); }}
            >
              {option.label}<span>{option.count}</span>
            </button>
          ))}
        </div>
      </ListHeading>
      {visibleRepositories.length > 0 ? (
        <div className="contribution-project-list">
          {visibleRepositories.map(project => (
            <ProjectCard
              key={project.repo}
              project={project}
              expanded={expandedRepos.has(project.repo)}
              updatingRepository={pendingRepository}
              onToggle={() => toggleExpanded(project.repo)}
              onHide={() => hide(project.repo)}
            />
          ))}
        </div>
      ) : (
        <div className="mypage-empty">
          <Icons.GitPullRequest size={20} />
          {repositories.length > 0 ? (
            <>
              <strong>해당 상태의 PR이 없습니다.</strong>
              <p>다른 상태를 선택하거나 전체 PR을 확인해 보세요.</p>
              <button type="button" onClick={() => setStatusFilter("all")}>전체 PR 보기</button>
            </>
          ) : (
            <>
              <strong>아직 모은 PR이 없습니다.</strong>
              <p>GitHub 동기화를 실행하면 프로젝트별 기여가 여기에 정리됩니다.</p>
              <button type="button" onClick={onPullRequestSync}>GitHub PR 동기화</button>
            </>
          )}
        </div>
      )}

      {ignoredRepositories.length > 0 && (
        <details className="contribution-hidden-projects">
          <summary>숨긴 프로젝트 {ignoredRepositories.length}개</summary>
          <ul>
            {ignoredRepositories.map(project => (
              <li key={project.repo}>
                <div><strong>{project.repo}</strong><span>PR {project.count}개 숨김</span></div>
                <button type="button" onClick={() => restore(project.repo)} disabled={!!pendingRepository}>
                  {pendingRepository === project.repo ? "복구 중" : "다시 표시"}
                </button>
              </li>
            ))}
          </ul>
        </details>
      )}
    </ContributionProjects>
  );
}

type ProjectCardProps = {
  project: RepositoryGroup;
  expanded: boolean;
  updatingRepository: string;
  onToggle: () => void;
  onHide: () => void;
};

function ProjectCard({ project, expanded, updatingRepository, onToggle, onHide }: ProjectCardProps) {
  const visibleItems = expanded ? project.items : project.items.slice(0, 3);

  return (
    <article className="contribution-project-card">
      <header>
        <img src={project.avatarUrl || getRepoVisual(project.repo).image} alt="" width="52" height="52" referrerPolicy="no-referrer" />
        <div className="contribution-project-title">
          <span>{project.languageTags.join(" · ") || "Open Source"}</span>
          <h3>{project.repo}</h3>
          <p>
            ★ {project.repositoryStars.toLocaleString()} · {project.mergedCount}개 병합 · {project.openCount}개 진행 중
            {project.closedCount ? ` · ${project.closedCount}개 닫힘` : ""} · 변경 파일 {project.changedFiles}개
          </p>
        </div>
        <div className="contribution-project-diff" aria-label={`추가 ${project.additions.toLocaleString()}줄, 삭제 ${project.deletions.toLocaleString()}줄`}>
          <span className="contribution-additions">+{project.additions.toLocaleString()}</span>
          <span className="contribution-deletions">-{project.deletions.toLocaleString()}</span>
        </div>
        <button type="button" className="contribution-hide-button" onClick={onHide} disabled={!!updatingRepository}>
          {updatingRepository === project.repo ? "숨기는 중" : "프로젝트 숨기기"}
        </button>
      </header>
      <div className="contribution-pr-list">
        {visibleItems.map(item => {
          const state = pullRequestState(item);
          const date = new Date(item.data?.mergedAt || item.data?.closedAt || item.updatedAt);
          return (
            <a className="contribution-pr-row" key={item.id} href={item.url || undefined} target="_blank" rel="noopener noreferrer">
              <span className={`is-${state.toLowerCase()}`}>{state}</span>
              <strong>{item.title}</strong>
              <small>#{item.data?.number || ""} · {contributionDateFormatter.format(date)}</small>
              <Icons.ArrowRight />
            </a>
          );
        })}
      </div>
      {project.items.length > 3 && (
        <button type="button" className="contribution-expand-button" onClick={onToggle}>
          {expanded ? "대표 PR만 보기" : `전체 PR ${project.items.length}개 보기`}
        </button>
      )}
    </article>
  );
}
