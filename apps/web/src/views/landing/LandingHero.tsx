"use client";

import styled from "@emotion/styled";
import { GitHubStartLink } from "./GitHubStartLink";
import { ExampleSummary } from "./ExampleSummary";
import { ExampleProject } from "./ExampleProject";

const Hero = styled.section(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 520fr) minmax(0, 536fr)",
  gap: `clamp(${theme.spacing.px24}px, 5.6vw, ${theme.spacing.px64}px)`,
  alignItems: "center",
  paddingBlockStart: theme.spacing.px80,
  paddingBlockEnd: theme.spacing.px32,
  "@media (max-width: 767px)": {
    gridTemplateColumns: "minmax(0, 1fr)",
    gap: theme.spacing.px40,
    paddingBlockStart: theme.spacing.px40,
    paddingBlockEnd: theme.spacing.px16
  }
}));

const Copy = styled.div(({ theme }) => ({
  display: "grid",
  justifyItems: "start",
  gap: theme.spacing.px24,
  "& h1": {
    ...theme.typography.hero,
    fontSize: "clamp(40px, 5vw, 64px)",
    lineHeight: 1.25,
    letterSpacing: "-.03em"
  },
  "& p": { ...theme.typography.lead, color: theme.colors.text.secondary },
  "& small": {
    ...theme.typography.caption,
    display: "block",
    marginTop: theme.spacing.px12,
    color: theme.colors.text.tertiary
  },
  "@media (max-width: 767px)": {
    "& h1": { ...theme.typography.display, letterSpacing: "-.03em" },
    "& p": theme.typography.body,
    "& > div": { width: "100%" }
  }
}));

const Badge = styled.span(({ theme }) => ({
  ...theme.typography.label,
  backgroundColor: theme.colors.action.selected,
  color: theme.colors.action.selectedText,
  paddingBlock: theme.spacing.px8,
  paddingInline: theme.spacing.px12,
  borderRadius: theme.radius.pill
}));

const Preview = styled.figure(({ theme }) => ({
  display: "grid",
  gap: theme.spacing.px16,
  minWidth: 0,
  "& figcaption": {
    ...theme.typography.caption,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "baseline",
    gap: theme.spacing.px8,
    color: theme.colors.text.tertiary
  },
  "& figcaption strong": { ...theme.typography.label, color: theme.colors.action.primary }
}));

export function LandingHero() {
  return (
    <Hero aria-labelledby="landing-title">
      <Copy>
        <Badge>GitHub 기여 포트폴리오</Badge>
        <h1 id="landing-title">흩어진 기여를,<br />하나의 링크로.</h1>
        <p>내가 만든 PR을 프로젝트별로 모으고,<br />기여 현황과 공개 범위를 한곳에서 관리하세요.</p>
        <div>
          <GitHubStartLink />
          <small>공개 저장소의 PR만 사용해요.<br />비공개 저장소 접근 권한은 요청하지 않아요.</small>
        </div>
      </Copy>
      <Preview>
        <figcaption><strong>내 기여 대시보드</strong><span>화면 일부 예시</span></figcaption>
        <ExampleSummary />
        <ExampleProject />
      </Preview>
    </Hero>
  );
}
