"use client";

import Link from "next/link";
import styled from "@emotion/styled";
import { ActionLink } from "../../components/ui/Action";
import { LandingHero } from "./LandingHero";
import { LandingSteps } from "./LandingSteps";
import { LandingSharing } from "./LandingSharing";

const Landing = styled.div(({ theme }) => ({
  minHeight: "100dvh",
  backgroundColor: theme.colors.background.surface,
  color: theme.colors.text.primary,
  wordBreak: "keep-all",
  "& a:focus-visible": {
    outline: `2px solid ${theme.colors.action.primary}`,
    outlineOffset: 3
  }
}));

const Header = styled.header(({ theme }) => ({
  maxWidth: 1440,
  minHeight: 100,
  marginInline: "auto",
  paddingInline: `clamp(${theme.spacing.px16}px, 5.56vw, ${theme.spacing.px80}px)`,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: theme.spacing.px16,
  "@media (max-width: 767px)": { paddingInline: theme.spacing.px16 }
}));

const Brand = styled(Link)(({ theme }) => ({
  ...theme.typography.subtitle,
  display: "inline-flex",
  alignItems: "center",
  gap: theme.spacing.px8,
  color: "inherit",
  textDecoration: "none"
}));

const Content = styled.div(({ theme }) => ({
  width: `min(1120px, calc(100% - 2 * ${theme.spacing.px16}px))`,
  marginInline: "auto",
  display: "grid",
  gap: theme.spacing.px64,
  "@media (max-width: 767px)": { gap: theme.spacing.px48 }
}));

const Footer = styled.footer(({ theme }) => ({
  ...theme.typography.caption,
  display: "flex",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: theme.spacing.px16,
  paddingBlock: theme.spacing.px32,
  backgroundColor: theme.colors.background.surface,
  borderTopColor: theme.appShell.footer.border,
  color: theme.colors.text.tertiary,
  "& nav": { display: "flex", gap: theme.spacing.px24 },
  "& > span": { color: theme.appShell.footer.color },
  "& a": { color: theme.appShell.footer.link },
  "& a:hover": { textDecoration: "underline" },
  "@media (max-width: 767px)": { flexDirection: "column" }
}));

export function LandingPage() {
  return (
    <Landing>
      <Header>
        <Brand href="/" aria-label="기여로 홈">
          <img src="/landing/brand.svg" width={32} height={32} alt="" />
          기여로
        </Brand>
        <ActionLink href="/contributions" variant="secondary">GitHub로 시작</ActionLink>
      </Header>
      <Content>
        <Sections>
          <LandingHero />
          <LandingSteps />
          <LandingSharing />
        </Sections>
        <Footer>
          <span>© 2026 기여로</span>
          <nav aria-label="하단 메뉴">
            <Link href="/privacy">개인정보 처리방침</Link>
            <a href="mailto:imde0205@gmail.com">문의하기</a>
          </nav>
        </Footer>
      </Content>
    </Landing>
  );
}

const Sections = styled.main(({ theme }) => ({
  display: "grid",
  gap: theme.spacing.px64,
  "@media (max-width: 767px)": { gap: theme.spacing.px48 }
}));
