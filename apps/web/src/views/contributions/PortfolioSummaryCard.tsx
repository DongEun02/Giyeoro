import { useState } from "react";
import { useRouter } from "next/navigation";
import { useOssApp } from "../../app/OssAppContext";
import { createPublicPortfolioSnapshot } from "../../services/publicPortfolio";
import { BrandMark } from "../../shared/ui/BrandMark";
import { Icons } from "../../shared/ui/Icons";
import { ActionButton } from "../../shared/ui/Action";
import type { AuthUser } from "../../services/auth";
import { portfolioStatusFilters, type PortfolioStatusFilter } from "../../../shared/publicPortfolio";
import { getStatusFilters, pullRequestState, type RepositoryGroup } from "./contributionProjects";
import { ProfileAndMetrics, ShareSettings, SummaryCard } from "./Dashboard.styles";

type PortfolioSummaryCardProps = {
  user: AuthUser;
  repositories: RepositoryGroup[];
};

const individualShareOptions = portfolioStatusFilters.filter(option => option.value !== "all");

export function PortfolioSummaryCard({ user, repositories }: PortfolioSummaryCardProps) {
  const router = useRouter();
  const {
    portfolioStatuses: shareStatuses,
    setPortfolioStatuses: setShareStatuses,
    portfolioPath,
    triggerToast
  }: {
    portfolioStatuses: PortfolioStatusFilter[];
    setPortfolioStatuses: (statuses: PortfolioStatusFilter[]) => void;
    portfolioPath: string;
    triggerToast: (message: string) => void;
  } = useOssApp();
  const [copiedStatusKey, setCopiedStatusKey] = useState<string | null>(null);
  const [isSharing, setIsSharing] = useState(false);
  const shareStatusKey = [...shareStatuses].sort().join(",");
  const selectedPortfolioCopied = copiedStatusKey === shareStatusKey;

  async function copyShareLink() {
    if (isSharing || shareStatuses.length === 0) return;
    setIsSharing(true);
    setCopiedStatusKey(null);
    try {
      const snapshotId = await createPublicPortfolioSnapshot(shareStatuses);
      const shareUrl = new URL(`/share/${encodeURIComponent(snapshotId)}`, window.location.origin).toString();
      await navigator.clipboard.writeText(shareUrl);
      setCopiedStatusKey(shareStatusKey);
      triggerToast("현재 포트폴리오를 공유본으로 저장하고 링크를 복사했습니다.");
    } catch (error) {
      triggerToast(error instanceof Error ? error.message : "공유 링크를 만들지 못했습니다.");
    } finally {
      setIsSharing(false);
    }
  }

  const selectedShareStatuses = individualShareOptions
    .map(option => option.value)
    .filter(status => shareStatuses.includes("all") || shareStatuses.includes(status));
  const portfolioSummaryFilters = getStatusFilters(repositories).filter(option => option.value !== "all"
    && (shareStatuses.includes("all") || shareStatuses.includes(option.value)));
  const portfolioProjectCount = repositories.filter(project => project.items.some(item =>
    shareStatuses.includes("all") || shareStatuses.some(status => status === pullRequestState(item).toLowerCase())
  )).length;

  return (
    <SummaryCard aria-label="포트폴리오 요약">
      <ProfileAndMetrics>
        <div className="mypage-profile">
          <a href={user.profileUrl} target="_blank" rel="noreferrer" aria-label={`${user.login} GitHub 프로필 열기`}>
            {user.avatarUrl ? <img src={user.avatarUrl} alt="" width="40" height="40" referrerPolicy="no-referrer" /> : <BrandMark size={40} />}
          </a>
          <div><strong>{user.name}</strong><span>@{user.login}</span></div>
        </div>
        <div className="contribution-summary-stats" role="status" aria-atomic="true">
          <div><strong>{portfolioProjectCount}</strong><span>프로젝트</span></div>
          {portfolioSummaryFilters.map(option => (
            <div key={option.value}>
              <strong>{option.count}</strong>
              <span>{option.value === "merged" ? "병합된 PR" : option.value === "open" ? "진행 중 PR" : "닫힌 PR"}</span>
            </div>
          ))}
        </div>
      </ProfileAndMetrics>
      <ShareSettings>
        <fieldset disabled={isSharing} aria-describedby="portfolio-display-help">
          <legend>공개 포트폴리오에 표시할 PR</legend>
          <div className="portfolio-share-statuses">
            {individualShareOptions.map(({ value }) => (
              <label key={value}>
                <input
                  type="checkbox"
                  checked={selectedShareStatuses.includes(value)}
                  onChange={event => setShareStatuses(event.target.checked
                    ? [...selectedShareStatuses, value]
                    : selectedShareStatuses.filter(status => status !== value))}
                />
                {value === "merged" ? "병합된 PR" : value === "open" ? "진행 중 PR" : "닫힌 PR"}
              </label>
            ))}
          </div>
        </fieldset>
        <p id="portfolio-display-help">선택한 상태의 PR만 공개 페이지와 새 공유 링크에 표시돼요.</p>
        {shareStatuses.length === 0 ? <small role="status">표시할 상태를 하나 이상 선택해 주세요.</small> : null}
        <div className="portfolio-share-controls">
          <ActionButton type="button" variant="secondary" onClick={() => router.push(portfolioPath)} disabled={shareStatuses.length === 0}>
            공개 화면 미리보기
          </ActionButton>
          <ActionButton type="button" onClick={copyShareLink} disabled={isSharing || shareStatuses.length === 0}>
            {selectedPortfolioCopied ? <Icons.Check size={20} /> : <img src="/landing/clipboard.svg" alt="" width="20" height="20" />}
            {isSharing ? "공유본 만드는 중" : selectedPortfolioCopied ? "링크 복사됨" : "공유 링크 복사"}
          </ActionButton>
        </div>
      </ShareSettings>
    </SummaryCard>
  );
}
