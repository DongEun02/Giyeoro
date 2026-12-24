"use client";

import { ContributionDashboard } from "./ContributionDashboard";
import { ContributionLoginGate } from "./ContributionLoginGate";
import { DashboardContent, DashboardNotice, DashboardSurface } from "./Dashboard.styles";
import { useOssApp } from "../../app/OssAppContext";
import { useContributionWorkspace } from "./useContributionWorkspace";

export function ContributionsPage() {
  const { authUser, authLoading, workspaceLoading, workspaceError, trackedTasks } = useOssApp();
  const { sync, visibility } = useContributionWorkspace();

  function renderWorkspace() {
    if (authLoading || !authUser) {
      return <ContributionLoginGate loading={authLoading} />;
    }

    if (workspaceLoading) {
      return <DashboardNotice role="status">저장된 기여 목록을 불러오고 있습니다.</DashboardNotice>;
    }

    return (
      <>
        {workspaceError && (
          <DashboardNotice role="alert">
            <strong>기여 목록을 불러오지 못했습니다.</strong>
            <p>{workspaceError}</p>
          </DashboardNotice>
        )}
        <ContributionDashboard user={authUser} items={trackedTasks} sync={sync} visibility={visibility} />
      </>
    );
  }

  return (
    <DashboardSurface>
      <DashboardContent>{renderWorkspace()}</DashboardContent>
    </DashboardSurface>
  );
}
