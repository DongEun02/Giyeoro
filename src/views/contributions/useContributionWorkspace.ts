import { useCallback, useEffect, useRef, useState } from "react";
import { useOssApp } from "../../app/OssAppContext";
import {
  fetchIgnoredPullRequests, hideRemoteRepository, restoreIgnoredRepository,
  type IgnoredPullRequest, type PullRequestSyncResult
} from "../../services/workspace";

type SyncResult = Pick<PullRequestSyncResult, "syncedAt" | "importedCount" | "scannedCount" | "truncated">;

export type ContributionSync = {
  loading: boolean;
  progress: number;
  error: string;
  lastResult: SyncResult;
  run: () => void;
};

export type RepositoryVisibility = {
  ignoredPullRequests: IgnoredPullRequest[];
  pendingRepository: string;
  hide: (repo: string) => void;
  restore: (repo: string) => void;
};

const EMPTY_SYNC_RESULT: SyncResult = {
  syncedAt: "",
  importedCount: 0,
  scannedCount: 0,
  truncated: false
};

export function useContributionWorkspace() {
  const { authUser, authLoading, workspaceLoading, syncGithubPullRequests, refreshWorkspaceItems, triggerToast } = useOssApp();
  const [pullRequestSyncLoading, setPullRequestSyncLoading] = useState(false);
  const [pullRequestSyncProgress, setPullRequestSyncProgress] = useState(0);
  const [pullRequestSyncError, setPullRequestSyncError] = useState("");
  const [pullRequestSyncResult, setPullRequestSyncResult] = useState(EMPTY_SYNC_RESULT);
  const [updatingRepository, setUpdatingRepository] = useState("");
  const [ignoredPullRequests, setIgnoredPullRequests] = useState<IgnoredPullRequest[]>([]);
  const ignoredRequestVersion = useRef(0);
  const syncGithubPullRequestsRef = useRef(syncGithubPullRequests);
  const triggerToastRef = useRef(triggerToast);
  const syncControllerRef = useRef<AbortController | null>(null);
  syncGithubPullRequestsRef.current = syncGithubPullRequests;
  triggerToastRef.current = triggerToast;

  const applySyncResult = useCallback((result: PullRequestSyncResult) => {
    setPullRequestSyncResult({
      syncedAt: result.syncedAt,
      importedCount: result.importedCount,
      scannedCount: result.scannedCount,
      truncated: result.truncated
    });
  }, []);

  const refreshIgnoredPullRequests = useCallback(async (signal?: AbortSignal) => {
    const version = ++ignoredRequestVersion.current;
    const items = await fetchIgnoredPullRequests(signal);
    if (!signal?.aborted && version === ignoredRequestVersion.current) setIgnoredPullRequests(items);
  }, []);

  useEffect(() => {
    if (authLoading || !authUser) return;
    const controller = new AbortController();
    setIgnoredPullRequests([]);
    void refreshIgnoredPullRequests(controller.signal).catch(error => {
      if (!controller.signal.aborted) setPullRequestSyncError(error instanceof Error ? error.message : "숨긴 프로젝트를 불러오지 못했습니다.");
    });
    return () => controller.abort();
  }, [authLoading, authUser?.login, refreshIgnoredPullRequests]);

  const runPullRequestSync = useCallback(async (
    force: boolean,
    announce: boolean,
    controller = new AbortController()
  ) => {
    if (syncControllerRef.current && !syncControllerRef.current.signal.aborted) return;
    syncControllerRef.current = controller;
    setPullRequestSyncLoading(true);
    setPullRequestSyncProgress(0);
    setPullRequestSyncError("");
    let importedCount = 0;
    let scannedCount = 0;
    try {
      let nextForce = force;
      while (!controller.signal.aborted) {
        const result = await syncGithubPullRequestsRef.current(nextForce, controller.signal) as PullRequestSyncResult;
        if (controller.signal.aborted) return;
        applySyncResult(result);
        if (result.synced) {
          importedCount += result.importedCount;
          scannedCount += result.scannedCount;
          setPullRequestSyncProgress(scannedCount);
        }
        if (!result.truncated) break;
        nextForce = false;
        await new Promise(resolve => window.setTimeout(resolve, 500));
      }
      if (controller.signal.aborted) return;
      if (announce) {
        triggerToastRef.current(
          importedCount > 0
            ? `새로운 GitHub PR ${importedCount}개를 가져왔습니다.`
            : "GitHub PR을 최신 상태로 확인했습니다."
        );
      }
    } catch (error) {
      if (controller.signal.aborted) return;
      const message = error instanceof Error
        ? error.message
        : "GitHub에서 기여한 PR을 동기화하지 못했습니다.";
      setPullRequestSyncError(message);
      if (announce) triggerToastRef.current(message);
    } finally {
      if (syncControllerRef.current === controller) {
        syncControllerRef.current = null;
        if (!controller.signal.aborted) setPullRequestSyncLoading(false);
      }
    }
  }, [applySyncResult]);

  useEffect(() => {
    if (authLoading || !authUser || workspaceLoading) return undefined;
    const controller = new AbortController();
    void runPullRequestSync(false, false, controller);
    return () => controller.abort();
  }, [authLoading, authUser?.login, workspaceLoading, runPullRequestSync]);

  useEffect(() => () => syncControllerRef.current?.abort(), []);

  const handleHideRepository = async (repo: string) => {
    if (updatingRepository) return;
    setUpdatingRepository(repo);
    setPullRequestSyncError("");
    syncControllerRef.current?.abort();
    setPullRequestSyncLoading(false);
    try {
      await hideRemoteRepository(repo);
      await Promise.all([refreshWorkspaceItems(), refreshIgnoredPullRequests()]);
      triggerToast(`'${repo}' 프로젝트를 공개 목록에서 숨겼습니다.`);
    } catch (error) {
      const message = error instanceof Error ? error.message : "프로젝트를 숨기지 못했습니다.";
      setPullRequestSyncError(message);
      triggerToast(message);
    } finally {
      setUpdatingRepository("");
    }
  };

  const handleRestoreRepository = async (repo: string) => {
    if (updatingRepository) return;
    setUpdatingRepository(repo);
    setPullRequestSyncError("");
    syncControllerRef.current?.abort();
    setPullRequestSyncLoading(false);
    try {
      await restoreIgnoredRepository(repo);
      await Promise.all([refreshWorkspaceItems(), refreshIgnoredPullRequests()]);
      triggerToast(`'${repo}' 프로젝트를 다시 공개 목록에 추가했습니다.`);
    } catch (error) {
      const message = error instanceof Error ? error.message : "프로젝트를 복구하지 못했습니다.";
      setPullRequestSyncError(message);
      triggerToast(message);
    } finally {
      setUpdatingRepository("");
    }
  };

  const sync: ContributionSync = {
    loading: pullRequestSyncLoading,
    progress: pullRequestSyncProgress,
    error: pullRequestSyncError,
    lastResult: pullRequestSyncResult,
    run: () => runPullRequestSync(!pullRequestSyncResult.truncated, true)
  };

  const visibility: RepositoryVisibility = {
    ignoredPullRequests,
    pendingRepository: updatingRepository,
    hide: handleHideRepository,
    restore: handleRestoreRepository
  };

  return { sync, visibility };
}
