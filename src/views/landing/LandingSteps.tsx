"use client";

import styled from "@emotion/styled";

const steps = [
  { title: "GitHub로 연결하기", description: ["GitHub 계정으로 로그인하고", "공개된 기여 기록을 가져와요."] },
  { title: "기여 현황 확인하기", description: ["프로젝트별 PR과 병합·진행 상태를", "대시보드에서 확인해요."] },
  { title: "공개 범위 정해 공유하기", description: ["요약에서 공개할 PR을 고르고,", "미리보기와 링크 복사를 이용해요."] }
];

const Steps = styled.section(({ theme }) => ({
  paddingBlock: theme.spacing.px48,
  "& header": { display: "grid", gap: theme.spacing.px8, marginBottom: theme.spacing.px32 },
  "& header p": { ...theme.typography.label, color: theme.colors.action.primary },
  "& h2": theme.typography.heading,
  "@media (max-width: 767px)": { paddingBlock: theme.spacing.px16 }
}));

const List = styled.ol(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
  gap: theme.spacing.px24,
  "& li": {
    display: "grid",
    alignContent: "start",
    gap: theme.spacing.px16,
    minHeight: 200,
    padding: theme.spacing.px24,
    border: `1px solid ${theme.colors.border}`,
    borderRadius: theme.radius.large
  },
  "& span": { ...theme.typography.metric, color: theme.colors.action.primary },
  "& h3": theme.typography.title,
  "& p": { ...theme.typography.body, color: theme.colors.text.secondary },
  "@media (max-width: 767px)": { gridTemplateColumns: "minmax(0, 1fr)" }
}));

export function LandingSteps() {
  return (
    <Steps aria-labelledby="landing-steps-title">
      <header>
        <p>HOW IT WORKS</p>
        <h2 id="landing-steps-title">연결하고, 모으고, 공유하세요.</h2>
      </header>
      <List role="list">
        {steps.map(({ title, description }, index) => (
          <li key={title}>
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <h3>{title}</h3>
            <p>{description[0]}<br />{description[1]}</p>
          </li>
        ))}
      </List>
    </Steps>
  );
}
