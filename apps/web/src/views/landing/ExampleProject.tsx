"use client";

import styled from "@emotion/styled";

const Project = styled.article(({ theme }) => ({
  backgroundColor: theme.colors.background.surface,
  border: "1px solid #e0e5e1",
  borderRadius: theme.radius.card,
  overflow: "hidden",
  "& header": { display: "grid", gap: theme.spacing.px16, padding: theme.projectList.padding }
}));

const Repository = styled.div(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing.px16,
  "& img": { borderRadius: 13 },
  "& div": { display: "grid", gap: theme.spacing.px4 },
  "& span": { color: "#32805b", fontSize: 11, lineHeight: "16px", fontWeight: 700 },
  "& h2": { fontSize: 18, lineHeight: "27px", fontWeight: 600 },
  "& p": { ...theme.typography.caption, color: theme.colors.text.tertiary }
}));

const Diff = styled.div(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing.px16,
  ...theme.typography.label,
  fontWeight: 700,
  "& span:first-of-type": { color: theme.colors.status.open },
  "& span:nth-of-type(2)": { color: theme.colors.status.closed },
  "& button": {
    ...theme.typography.caption,
    paddingBlock: theme.spacing.px8,
    paddingInline: theme.projectList.hideActionPaddingInline,
    border: "1px solid #e0e5e1",
    borderRadius: theme.radius.medium,
    color: theme.colors.text.tertiary
  }
}));

const PullRequest = styled.div(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "58px minmax(0, 1fr) 16px",
  alignItems: "center",
  gap: theme.spacing.px12,
  borderTop: "1px solid #edf0ed",
  paddingBlock: theme.projectList.pullRequestPaddingBlock,
  paddingInline: theme.projectList.padding,
  ...theme.typography.label,
  fontWeight: 700,
  "& span": { color: theme.colors.status.merged, fontSize: 11, lineHeight: "16px", fontWeight: 800 },
  "& strong": { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }
}));

export function ExampleProject() {
  return (
    <Project aria-label="프로젝트별 기여 예시">
      <header>
        <Repository>
          <img src="/landing/vercel.png" width={44} height={44} alt="" />
          <div>
            <span>TypeScript</span>
            <h2>vercel/next.js</h2>
            <p>예시 데이터 · 3개 병합 · 1개 진행 중</p>
          </div>
        </Repository>
        <Diff>
          <span>+128</span><span>-32</span>
          <button type="button" disabled>프로젝트 숨기기</button>
        </Diff>
      </header>
      <PullRequest>
        <span>Merged</span>
        <strong>docs: improve the getting started guide</strong>
        <img src="/landing/chevron.svg" width={16} height={16} alt="" />
      </PullRequest>
    </Project>
  );
}
