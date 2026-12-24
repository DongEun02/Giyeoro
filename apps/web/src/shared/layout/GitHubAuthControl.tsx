"use client";

import styled from "@emotion/styled";
import { Icons } from "../ui/Icons";
import type { AuthUser } from "../../services/auth";
import type { GiyeoroTheme } from "../../styles/theme";

type GitHubAuthControlProps = {
  user: AuthUser | null;
  loading: boolean;
  loggingOut: boolean;
  loginHref: string;
  onLogin: () => void;
  onLogout: () => void;
};

const loginStyles = ({ theme }: { theme: GiyeoroTheme }) => ({
  gridColumn: 3,
  justifySelf: "end",
  width: "max-content",
  minWidth: 0,
  minHeight: theme.appShell.account.height,
  paddingInline: theme.appShell.account.loginPadding,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: theme.appShell.account.loginGap,
  border: `1px solid ${theme.appShell.account.loginBorder}`,
  borderRadius: theme.radius.medium,
  backgroundColor: theme.colors.background.surface,
  color: theme.appShell.ink,
  fontSize: theme.appShell.account.textSize,
  fontWeight: 700,
  textDecoration: "none",
  whiteSpace: "nowrap",
  "& svg": { width: theme.spacing.px16, height: theme.spacing.px16 },
  "&:hover": {
    borderColor: theme.appShell.account.loginHoverBorder,
    backgroundColor: theme.appShell.account.loginHoverBackground
  },
  "&:disabled": { cursor: "wait", opacity: 0.65 },
  [theme.appShell.media.mobileNav]: {
    gridColumn: 2,
    width: theme.appShell.account.height,
    paddingInline: theme.spacing.none,
    "& span": { display: "none" }
  }
});

const LoginLink = styled.a(loginStyles);
const LoadingButton = styled.button(loginStyles);

const Account = styled.div(({ theme }) => ({
  minHeight: theme.appShell.account.height,
  display: "flex",
  alignItems: "center",
  gap: theme.appShell.account.gap,
  [theme.appShell.media.narrowAccount]: {
    maxWidth: "64vw",
    overflowX: "auto",
    paddingBlockEnd: theme.appShell.account.scrollPadding
  },
  [theme.appShell.media.hideHeaderMark]: { maxWidth: "67vw" }
}));

const Profile = styled.a(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  minWidth: 0,
  gap: theme.appShell.account.gap,
  color: theme.appShell.account.profileText,
  fontSize: theme.appShell.account.textSize,
  fontWeight: 700,
  textDecoration: "none",
  "&:hover": { color: theme.appShell.ink },
  "& img": {
    width: theme.appShell.account.avatarSize,
    height: theme.appShell.account.avatarSize,
    flex: "none",
    border: `1px solid ${theme.appShell.account.avatarBorder}`,
    borderRadius: theme.radius.pill,
    objectFit: "cover"
  },
  "& span": {
    maxWidth: 100,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
  },
  [theme.appShell.media.mobileNav]: { "& span": { display: "none" } }
}));

const Logout = styled.button(({ theme }) => ({
  minHeight: theme.appShell.account.logoutHeight,
  paddingInline: theme.spacing.px8,
  borderRadius: theme.appShell.account.logoutRadius,
  color: theme.appShell.account.logoutText,
  fontSize: theme.appShell.account.logoutTextSize,
  fontWeight: 600,
  "&:hover": {
    backgroundColor: theme.appShell.account.logoutHoverBackground,
    color: theme.appShell.account.logoutHoverText
  },
  "&:disabled": { cursor: "wait", opacity: 0.65 },
  [theme.appShell.media.mobileNav]: { paddingInline: theme.appShell.account.logoutMobilePadding }
}));

export function GitHubAuthControl({ user, loading, loggingOut, loginHref, onLogin, onLogout }: GitHubAuthControlProps) {
  if (loading) {
    return (
      <LoadingButton type="button" aria-label="확인 중" aria-busy="true" disabled>
        <Icons.Github />
        <span>확인 중</span>
      </LoadingButton>
    );
  }

  if (!user) {
    return (
      <LoginLink href={loginHref} onClick={onLogin} aria-label="GitHub 로그인">
        <Icons.Github />
        <span>GitHub 로그인</span>
      </LoginLink>
    );
  }

  return (
    <Account>
      <Profile
        href={user.profileUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={`${user.login} GitHub 프로필 열기`}
      >
        <img
          src={user.avatarUrl}
          alt=""
          width="26"
          height="26"
          referrerPolicy="no-referrer"
        />
        <span>{user.name}</span>
      </Profile>
      <Logout type="button" onClick={onLogout} disabled={loggingOut}>
        {loggingOut ? "처리 중" : "로그아웃"}
      </Logout>
    </Account>
  );
}
