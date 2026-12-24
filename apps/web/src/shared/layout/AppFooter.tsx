"use client";

import Link from "next/link";
import styled from "@emotion/styled";
import { ShellBrandMark, ShellContainer } from "./ShellElements";

const Footer = styled.footer(({ theme }) => ({
  backgroundColor: theme.colors.background.surface,
  borderTop: `1px solid ${theme.appShell.footer.border}`
}));

const Inner = styled(ShellContainer)(({ theme }) => ({
  paddingBlockStart: theme.appShell.footer.paddingTop,
  paddingBlockEnd: theme.appShell.footer.paddingBottom,
  color: theme.appShell.footer.color,
  "& > p": {
    marginBlockStart: theme.appShell.footer.secondaryGap,
    color: theme.appShell.footer.copyright,
    fontSize: theme.appShell.footer.copyrightTextSize
  }
}));

const Top = styled.div(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing.px32,
  overflowX: "auto",
  whiteSpace: "nowrap",
  scrollbarWidth: "none",
  "&::-webkit-scrollbar": { display: "none" },
  [theme.appShell.media.compact]: { gap: theme.appShell.footer.secondaryGap }
}));

const Brand = styled.div(({ theme }) => ({
  display: "flex",
  flex: "none",
  alignItems: "center",
  gap: theme.appShell.brandGap,
  fontSize: theme.appShell.compactBrandTextSize
}));

const Links = styled.nav(({ theme }) => ({
  display: "flex",
  flex: "none",
  gap: theme.appShell.footer.secondaryGap,
  "& a": {
    color: theme.appShell.footer.link,
    fontSize: theme.appShell.footer.linkTextSize,
    fontWeight: 700
  },
  [theme.appShell.media.compact]: { columnGap: theme.appShell.footer.compactLinkGap }
}));

export function AppFooter() {
  return (
    <Footer>
      <Inner>
        <Top>
          <Brand>
            <ShellBrandMark />
            <strong>기여로</strong>
          </Brand>
          <Links aria-label="하단 메뉴">
            <Link href="/contributions">내 기여</Link>
            <Link href="/privacy">개인정보 처리방침</Link>
            <a href="mailto:imde0205@gmail.com">문의하기</a>
          </Links>
        </Top>
        <p>오픈소스 기여를 기록하는 가장 간단한 방법. © 2026 기여로</p>
      </Inner>
    </Footer>
  );
}
