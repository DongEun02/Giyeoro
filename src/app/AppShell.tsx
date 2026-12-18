"use client";

import { useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import styled from "@emotion/styled";
import { Analytics } from "@vercel/analytics/react";
import { OssAppProvider } from "./OssAppContext";
import { AppHeader } from "../components/layout/AppHeader";
import { AppFooter } from "../components/layout/AppFooter";
import { Icons } from "../components/Icons";
import { initializeAnalytics, trackAnalyticsEvent } from "../services/analytics";
import { fetchAuthSession, getGithubLoginUrl, logoutGithub } from "../services/auth";
import type { AuthUser } from "../services/auth";
import {
  clearLegacyWorkspaceItems,
  indexWorkspaceItems,
  readLegacyWorkspaceItems
} from "../services/userWorkspace";
import type { WorkspaceItem } from "../services/userWorkspace";
import { fetchWorkspaceItems, syncRemoteGithubPullRequests, syncWorkspaceItems } from "../services/workspace";
import { buildPortfolioPath, readPortfolioStatuses, savePortfolioStatuses } from "../services/portfolioPreferences";
import type { PortfolioStatusFilter } from "../../shared/publicPortfolio";

const Root = styled.div(({ theme }) => ({
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
  WebkitFontSmoothing: "antialiased",
  MozOsxFontSmoothing: "grayscale",
  "& ::selection": {
    backgroundColor: theme.appShell.selection.background,
    color: theme.appShell.selection.text
  }
}));

const Main = styled.main({ flexGrow: 1 });

const Toast = styled.div(({ theme }) => ({
  position: "fixed",
  insetBlockEnd: theme.spacing.px24,
  insetInlineEnd: theme.spacing.px24,
  zIndex: 50,
  display: "flex",
  alignItems: "center",
  gap: theme.spacing.px8,
  paddingBlock: theme.appShell.toast.paddingBlock,
  paddingInline: theme.spacing.px16,
  border: `1px solid ${theme.appShell.toast.border}`,
  borderRadius: theme.radius.large,
  backgroundColor: theme.appShell.toast.background,
  color: theme.colors.text.inverse,
  fontSize: theme.typography.body.fontSize,
  lineHeight: "20px",
  boxShadow: theme.appShell.toast.shadow,
  "& svg": { color: theme.appShell.toast.icon }
}));

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [returnTo, setReturnTo] = useState(pathname);
  const isPortfolioPreview = pathname.startsWith("/portfolio");
  const isSharedPortfolio = pathname.startsWith("/share");
  const view = pathname === "/contributions" || pathname === "/mypage"
    ? "contributions"
    : isPortfolioPreview
      ? "portfolio"
      : isSharedPortfolio
        ? "share"
        : pathname.startsWith("/privacy") ? "privacy" : "landing";
  const [authUser, setAuthUser] = useState<AuthUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authLogoutLoading, setAuthLogoutLoading] = useState(false);
  const [trackedTasks, setTrackedTasks] = useState<Record<string, WorkspaceItem>>({});
  const [workspaceLoading, setWorkspaceLoading] = useState(false);
  const [workspaceError, setWorkspaceError] = useState("");
  const [toast, setToast] = useState("");
  const [portfolioSelections, setPortfolioSelections] = useState<Record<string, PortfolioStatusFilter[]>>({});
  const portfolioStatuses = useMemo(() => authUser
    ? portfolioSelections[authUser.login.toLowerCase()] ?? readPortfolioStatuses(authUser.login)
    : ["merged"] as PortfolioStatusFilter[], [authUser?.login, portfolioSelections]);
  const setPortfolioStatuses = (statuses: PortfolioStatusFilter[]) => {
    if (!authUser) return;
    savePortfolioStatuses(authUser.login, statuses);
    setPortfolioSelections(current => ({ ...current, [authUser.login.toLowerCase()]: statuses }));
  };
  const portfolioPath = authUser ? buildPortfolioPath(authUser.login, portfolioStatuses) : "/contributions";

  useEffect(() => { initializeAnalytics(); }, []);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    fetchAuthSession(controller.signal)
      .then(user => { if (active) setAuthUser(user); })
      .catch(error => { if (active && error?.name !== "AbortError") setAuthUser(null); })
      .finally(() => { if (active) setAuthLoading(false); });
    return () => { active = false; controller.abort(); };
  }, []);

  useEffect(() => {
    if (authLoading) return undefined;
    if (!authUser) {
      setTrackedTasks(readLegacyWorkspaceItems());
      setWorkspaceLoading(false);
      setWorkspaceError("");
      return undefined;
    }
    const controller = new AbortController();
    let active = true;
    setWorkspaceLoading(true);
    setWorkspaceError("");
    syncWorkspaceItems(Object.values(readLegacyWorkspaceItems()), controller.signal)
      .then(items => {
        if (!active) return;
        setTrackedTasks(indexWorkspaceItems(items));
        clearLegacyWorkspaceItems();
      })
      .catch(error => {
        if (active && error?.name !== "AbortError") setWorkspaceError(error instanceof Error ? error.message : "기여 목록을 불러오지 못했습니다.");
      })
      .finally(() => { if (active) setWorkspaceLoading(false); });
    return () => { active = false; controller.abort(); };
  }, [authLoading, authUser]);

  useEffect(() => {
    setReturnTo(`${pathname}${window.location.search}${window.location.hash}`);
    const parameters = new URLSearchParams(window.location.search);
    const errorCode = parameters.get("auth_error");
    if (!errorCode) return;
    const messages: Record<string, string> = {
      access_denied: "GitHub 로그인이 취소되었습니다.",
      invalid_flow: "로그인 요청이 만료되었습니다. 다시 시도해 주세요.",
      github_failed: "GitHub 로그인 중 오류가 발생했습니다. 다시 시도해 주세요."
    };
    setToast(messages[errorCode] || "GitHub 로그인을 완료하지 못했습니다.");
    parameters.delete("auth_error");
    router.replace(`${pathname}${parameters.size ? `?${parameters}` : ""}${window.location.hash}`);
  }, [pathname, router]);

  useEffect(() => {
    if (!toast) return undefined;
    const timeoutId = window.setTimeout(() => setToast(""), 3000);
    return () => window.clearTimeout(timeoutId);
  }, [toast]);

  const triggerToast = (message: string) => setToast(message);

  const handleGithubLogout = async () => {
    if (authLogoutLoading) return;
    setAuthLogoutLoading(true);
    try {
      await logoutGithub();
      setAuthUser(null);
      triggerToast("GitHub에서 로그아웃했습니다.");
      trackAnalyticsEvent("logout", { method: "github" });
    } catch (error) {
      triggerToast(error instanceof Error ? error.message : "GitHub에서 로그아웃하지 못했습니다.");
    } finally {
      setAuthLogoutLoading(false);
    }
  };

  const syncGithubPullRequests = async (force = false, signal?: AbortSignal) => {
    if (!authUser) throw new Error("GitHub 로그인이 필요합니다.");
    const result = await syncRemoteGithubPullRequests(force, signal);
    if (signal?.aborted) throw new DOMException("Aborted", "AbortError");
    setTrackedTasks(indexWorkspaceItems(result.items));
    return result;
  };

  const refreshWorkspaceItems = async () => {
    const items = await fetchWorkspaceItems();
    setTrackedTasks(indexWorkspaceItems(items));
  };

  const contextValue = {
    authUser,
    authLoading,
    workspaceLoading,
    workspaceError,
    trackedTasks,
    syncGithubPullRequests,
    refreshWorkspaceItems,
    portfolioStatuses,
    setPortfolioStatuses,
    portfolioPath,
    triggerToast
  };

  return (
    <OssAppProvider value={contextValue}>
      <Root className={view === "landing" ? "app-root app-root-landing" : "app-root"}>
        {toast ? <Toast role="status"><Icons.Check /><span>{toast}</span></Toast> : null}

        {view !== "landing" ? (
          <AppHeader
            view={view}
            portfolioPath={portfolioPath}
            canPreviewPortfolio={portfolioStatuses.length > 0}
            auth={{
              user: authUser,
              loading: authLoading,
              loggingOut: authLogoutLoading,
              loginHref: getGithubLoginUrl(returnTo),
              onLogin: () => trackAnalyticsEvent("login", { method: "github" }),
              onLogout: handleGithubLogout
            }}
          />
        ) : null}

        <Main
          as={view === "landing" ? "div" : "main"}
          className={view === "landing" ? "app-main landing-main" : "app-main"}
        >
          {children}
        </Main>

        {view === "contributions" || view === "privacy" ? <AppFooter /> : null}
      </Root>
      <Analytics />
    </OssAppProvider>
  );
}
