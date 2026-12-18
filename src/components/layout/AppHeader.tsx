"use client";

import type { ComponentProps } from "react";
import { useRouter } from "next/navigation";
import styled from "@emotion/styled";
import { GitHubAuthControl } from "../GitHubAuthControl";
import { ShellBrandMark, ShellContainer } from "./ShellElements";

type AppHeaderProps = {
  view: "contributions" | "portfolio" | "share" | "privacy";
  portfolioPath: string;
  canPreviewPortfolio: boolean;
  auth: ComponentProps<typeof GitHubAuthControl>;
};

const Header = styled.header(({ theme }) => ({
  position: "sticky",
  top: 0,
  zIndex: 40,
  backgroundColor: theme.appShell.header.background,
  color: theme.appShell.ink,
  borderBottom: `1px solid ${theme.appShell.header.border}`,
  backdropFilter: `blur(${theme.spacing.px12}px)`
}));

const Inner = styled(ShellContainer)(({ theme }) => ({
  height: theme.appShell.header.height,
  display: "grid",
  gridTemplateColumns: "150px minmax(0, 1fr) auto",
  alignItems: "center",
  gap: theme.spacing.px20,
  "&[data-share]": { gridTemplateColumns: "1fr" },
  [theme.appShell.media.narrowAccount]: { minHeight: theme.appShell.header.narrowHeight },
  [theme.appShell.media.mobileNav]: {
    height: "auto",
    minHeight: theme.appShell.header.height,
    gridTemplateColumns: "1fr auto",
    "&[data-share]": { gridTemplateColumns: "1fr auto" },
    columnGap: theme.spacing.px12,
    rowGap: theme.spacing.none,
    paddingBlockStart: theme.appShell.header.mobileTopPadding
  }
}));

const Brand = styled.button(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.appShell.brandGap,
  "& > span:last-of-type": {
    fontSize: theme.typography.title.fontSize,
    fontWeight: 800,
    lineHeight: 1.428571,
    whiteSpace: "nowrap"
  },
  [theme.appShell.media.hideHeaderMark]: { "& > span:first-of-type": { display: "none" } },
  [theme.appShell.media.compact]: {
    "& > span:first-of-type": { display: "grid" },
    "& > span:last-of-type": { fontSize: theme.appShell.compactBrandTextSize }
  }
}));

const Nav = styled.nav(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  gap: theme.appShell.header.navGap,
  height: theme.appShell.header.height,
  [theme.appShell.media.mobileNav]: {
    gridColumn: "1 / -1",
    gridRow: 2,
    height: theme.appShell.header.navHeight,
    justifyContent: "flex-start",
    gap: theme.spacing.px24,
    overflowX: "auto"
  }
}));

const NavButton = styled.button(({ theme }) => ({
  position: "relative",
  flex: "none",
  minHeight: theme.appShell.header.height,
  whiteSpace: "nowrap",
  color: theme.appShell.header.navText,
  fontSize: theme.typography.label.fontSize,
  lineHeight: 1.333333,
  fontWeight: 700,
  "&:hover, &[aria-current='page']": { color: theme.appShell.ink },
  "&[aria-current='page']::after": {
    content: '""',
    position: "absolute",
    insetInline: 0,
    bottom: 0,
    height: 2,
    backgroundColor: theme.appShell.ink
  },
  "&&:focus-visible": {
    outline: "none",
    boxShadow: `inset 0 -3px ${theme.appShell.ink}`
  },
  [theme.appShell.media.mobileNav]: { minHeight: theme.appShell.header.navHeight }
}));

export function AppHeader({ view, portfolioPath, canPreviewPortfolio, auth }: AppHeaderProps) {
  const router = useRouter();
  const showAccount = view === "contributions" || view === "portfolio";

  return (
    <Header>
      <Inner data-share={view === "share" ? "" : undefined}>
        <Brand type="button" onClick={() => router.push("/")}>
          <ShellBrandMark />
          <span>기여로</span>
        </Brand>
        {showAccount && auth.user ? (
          <Nav aria-label="주요 메뉴">
            <NavButton
              type="button"
              aria-current={view === "contributions" ? "page" : undefined}
              onClick={() => router.push("/contributions")}
            >
              내 기여
            </NavButton>
            <NavButton
              type="button"
              aria-current={view === "portfolio" ? "page" : undefined}
              disabled={!canPreviewPortfolio}
              onClick={() => router.push(portfolioPath)}
            >
              공개 페이지
            </NavButton>
          </Nav>
        ) : null}
        {showAccount ? <GitHubAuthControl {...auth} /> : null}
      </Inner>
    </Header>
  );
}
