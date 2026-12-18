import { ActionButton } from "../../shared/ui/Action";
import { SyncBanner } from "./Dashboard.styles";
import type { ContributionSync } from "./useContributionWorkspace";

type ContributionSyncBannerProps = {
  sync: ContributionSync;
  savedPullRequestCount: number;
};

const syncDateFormatter = new Intl.DateTimeFormat("ko-KR", {
  month: "short", day: "numeric", hour: "2-digit", minute: "2-digit"
});

export function ContributionSyncBanner({ sync, savedPullRequestCount }: ContributionSyncBannerProps) {
  const { loading, progress, error, lastResult, run } = sync;
  const { syncedAt, scannedCount, importedCount, truncated } = lastResult;
  const syncedAtLabel = syncedAt ? syncDateFormatter.format(new Date(syncedAt)) : "아직 동기화 전";

  return (
    <SyncBanner aria-labelledby="sync-title">
      <div>
        <h2 id="sync-title">GitHub 기여 동기화</h2>
        <p>공개된 외부 저장소 · 스타 50개 이상 프로젝트의 PR을 모아요.</p>
        <p aria-live="polite">
          {loading
            ? `GitHub PR 확인 중${progress ? ` · 이번 방문 ${progress}개 확인` : ""}`
            : syncedAt ? `최근 확인 ${syncedAtLabel}` : syncedAtLabel}
          {` · 저장된 PR ${savedPullRequestCount}개`}
          {!loading && syncedAt
            ? ` · ${scannedCount}개 확인, ${importedCount}개 새로 저장${truncated ? " · 이어서 확인 가능" : ""}`
            : ""}
        </p>
      </div>
      <ActionButton type="button" variant="secondary" onClick={run} disabled={loading}>
        <img src="/dashboard/refresh.svg" alt="" width="20" height="20" />
        {loading ? "확인 중" : error ? "다시 시도" : "지금 동기화"}
      </ActionButton>
      {error ? <p role="alert">{error}</p> : null}
    </SyncBanner>
  );
}
