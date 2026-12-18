"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  PortfolioAvatar, PortfolioContributions, PortfolioDiff, PortfolioEmpty, PortfolioHero,
  PortfolioLayout, PortfolioPrList, PortfolioProfile, PortfolioProject, PortfolioProjects,
  PortfolioState, PortfolioStats
} from "./PortfolioPage.styles";
import { BrandMark } from "../shared/ui/BrandMark";
import { Icons } from "../shared/ui/Icons";
import { getRepoVisual } from "../data/content";
import { fetchPublicPortfolio, fetchPublicPortfolioSnapshot } from "../services/publicPortfolio";
import type { PublicPortfolio, PublicPortfolioItem } from "../services/publicPortfolio";
import { parsePortfolioStatuses } from "../../shared/publicPortfolio";

const dateFormatter = new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "short", day: "numeric" });

const groupByRepository = (items: PublicPortfolioItem[]) => {
  const groups = new Map<string, PublicPortfolioItem[]>();
  items.forEach(item => {
    const current = groups.get(item.repo) || [];
    current.push(item);
    groups.set(item.repo, current);
  });
  return Array.from(groups, ([repo, contributions]) => {
    const sorted = [...contributions].sort((a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime());
    return {
      repo,
      items: sorted,
      additions: sorted.reduce((sum, item) => sum + (item.additions || 0), 0),
      deletions: sorted.reduce((sum, item) => sum + (item.deletions || 0), 0),
      changedFiles: sorted.reduce((sum, item) => sum + (item.changedFiles || 0), 0),
      avatarUrl: sorted[0]?.repositoryAvatarUrl || "",
      languages: Array.from(new Set(sorted.flatMap(item => item.languageTags))).slice(0, 3),
      latestAt: sorted[0]?.completedAt || ""
    };
  }).sort((a, b) => new Date(b.latestAt).getTime() - new Date(a.latestAt).getTime());
};

type PortfolioPageProps = {
  snapshot?: boolean;
  login?: string;
  snapshotId?: string;
  statusQuery?: string;
};

export function PortfolioPage({ snapshot = false, login = "", snapshotId = "", statusQuery = "" }: PortfolioPageProps) {
  const [portfolio, setPortfolio] = useState<PublicPortfolio | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expandedRepos, setExpandedRepos] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true); setError(""); setPortfolio(null);
    setExpandedRepos(new Set());
    const statuses = parsePortfolioStatuses(new URLSearchParams(statusQuery));
    if (!snapshot && !statuses) {
      setError("포트폴리오 PR 상태가 올바르지 않습니다."); setLoading(false);
      return () => controller.abort();
    }
    const request = snapshot
      ? fetchPublicPortfolioSnapshot(snapshotId, controller.signal)
      : fetchPublicPortfolio(login, controller.signal, statuses || ["merged"]);
    request
      .then(setPortfolio)
      .catch(fetchError => {
        if (fetchError instanceof DOMException && fetchError.name === "AbortError") return;
        setError(fetchError instanceof Error ? fetchError.message : "공개 포트폴리오를 불러오지 못했습니다.");
      })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [login, snapshot, snapshotId, statusQuery]);

  const repositories = useMemo(() => groupByRepository(portfolio?.items || []), [portfolio]);

  if (loading) {
    return (
      <PortfolioState role="status">
        <strong>{snapshot ? "공유된 포트폴리오를 열고 있습니다." : "기여 포트폴리오를 불러오고 있습니다."}</strong>
      </PortfolioState>
    );
  }
  if (error || !portfolio) {
    return (
      <PortfolioState role="alert">
        <Icons.Alert size={20} />
        <h1>포트폴리오를 표시할 수 없습니다.</h1>
        <p>{error || "공개 포트폴리오를 찾지 못했습니다."}</p>
        <Link href="/">기여로 홈으로 이동</Link>
      </PortfolioState>
    );
  }

  const { profile, items } = portfolio;
  const totalAdditions = items.reduce((sum, item) => sum + (item.additions || 0), 0);

  const toggleRepository = (repo: string) => setExpandedRepos(current => {
    const next = new Set(current);
    if (next.has(repo)) next.delete(repo); else next.add(repo);
    return next;
  });

  return (
    <PortfolioLayout>
      <PortfolioHero aria-labelledby="portfolio-title">
        <PortfolioProfile>
          <PortfolioAvatar href={profile.profileUrl || undefined} target="_blank" rel="noreferrer" aria-label={`${profile.login} GitHub 프로필 열기`}>
            {profile.avatarUrl ? <img src={profile.avatarUrl} alt="" width="72" height="72" referrerPolicy="no-referrer" /> : <BrandMark size={72} />}
          </PortfolioAvatar>
          <div>
            <span>Open Source Contributions</span>
            <h1 id="portfolio-title">{profile.name}의 오픈소스 기여</h1>
            <a href={profile.profileUrl || undefined} target="_blank" rel="noreferrer">@{profile.login}<Icons.ArrowRight size={14} /></a>
          </div>
        </PortfolioProfile>
        <p>{snapshot ? "공유 시점에 선택한 Pull Request를 그대로 보여주는 포트폴리오입니다." : "선택한 상태의 Pull Request를 프로젝트별로 정리했습니다."}</p>
      </PortfolioHero>

      <PortfolioStats aria-label="공개 기여 요약">
        <div><strong>{repositories.length}</strong><span>기여 프로젝트</span></div>
        <div><strong>{items.length}</strong><span>{items.every(item => !item.state || item.state === "merged") ? "병합된 PR" : snapshot ? "공유된 PR" : "선택한 PR"}</span></div>
        <div><strong>+{totalAdditions.toLocaleString()}</strong><span>추가한 코드</span></div>
        <div><strong>{new Set(items.flatMap(item => item.languageTags)).size}</strong><span>사용 언어</span></div>
      </PortfolioStats>

      <PortfolioContributions aria-labelledby="portfolio-contributions-title">
        <header>
          <div><span>Projects</span><h2 id="portfolio-contributions-title">프로젝트별 기여</h2></div>
          <strong>{repositories.length}개</strong>
        </header>
        {repositories.length > 0 ? (
          <PortfolioProjects>
            {repositories.map(project => {
              const expanded = expandedRepos.has(project.repo);
              const visibleItems = expanded ? project.items : project.items.slice(0, 3);
              return (
                <PortfolioProject key={project.repo}>
                  <header>
                    <img src={project.avatarUrl || getRepoVisual(project.repo).image} alt="" width="52" height="52" referrerPolicy="no-referrer" />
                    <div>
                      <span>{project.languages.join(" · ") || "Open Source"}</span>
                      <h3>{project.repo}</h3>
                      <p>{project.items.length}개의 PR · 변경 파일 {project.changedFiles}개 · 최근 {dateFormatter.format(new Date(project.latestAt))}</p>
                    </div>
                    <PortfolioDiff aria-label={`추가 ${project.additions.toLocaleString()}줄, 삭제 ${project.deletions.toLocaleString()}줄`}>
                      <span>+{project.additions.toLocaleString()}</span><span>-{project.deletions.toLocaleString()}</span>
                    </PortfolioDiff>
                  </header>
                  <PortfolioPrList>
                    {visibleItems.map(item => (
                      <a href={item.url || undefined} target="_blank" rel="noreferrer" key={item.id}>
                        <span data-status={item.state || "merged"}>{item.state === "open" ? "Open" : item.state === "closed" ? "Closed" : "Merged"}</span>
                        <strong>{item.title}</strong>
                        <small>#{item.number} · {dateFormatter.format(new Date(item.completedAt))}</small>
                        <Icons.ArrowRight />
                      </a>
                    ))}
                  </PortfolioPrList>
                  {project.items.length > 3 && (
                    <button type="button" onClick={() => toggleRepository(project.repo)}>
                      {expanded ? "대표 PR만 보기" : `전체 PR ${project.items.length}개 보기`}
                    </button>
                  )}
                </PortfolioProject>
              );
            })}
          </PortfolioProjects>
        ) : (
          <PortfolioEmpty>
            <Icons.GitPullRequest size={20} />
            <strong>{snapshot ? "공유된 PR이 없습니다." : "선택한 상태의 PR이 없습니다."}</strong>
            <p>{snapshot ? "공유 시점에 선택한 상태의 PR이 없습니다." : "내 기여에서 포트폴리오에 표시할 PR 상태를 변경해 보세요."}</p>
          </PortfolioEmpty>
        )}
      </PortfolioContributions>
    </PortfolioLayout>
  );
}
