"use client";

import styled from "@emotion/styled";
import { ActionButton } from "../../components/ui/Action";

const totals = [
  { label: "프로젝트", value: 4 },
  { label: "병합된 PR", value: 12 },
  { label: "진행 중 PR", value: 2 },
  { label: "닫힌 PR", value: 1 }
];

const Summary = styled.div(({ theme }) => ({
  display: "grid",
  backgroundColor: theme.colors.background.surface,
  border: `1px solid ${theme.colors.border}`,
  borderRadius: theme.radius.large,
  padding: theme.spacing.px20,
  gap: theme.spacing.px20,
  "&[data-layout=wide]": {
    gridTemplateColumns: "minmax(0, 1fr) minmax(0, 413px)",
    alignItems: "center",
    padding: theme.spacing.px24,
    gap: theme.spacing.px32
  },
  "@media (max-width: 900px)": {
    "&[data-layout=wide]": { gridTemplateColumns: "minmax(0, 1fr)", gap: theme.spacing.px20, padding: theme.spacing.px20 }
  }
}));

const Profile = styled.div(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing.px12,
  "& img": { borderRadius: theme.radius.medium },
  "& strong": { ...theme.typography.subtitle, display: "block", marginBottom: theme.spacing.px4 },
  "& span": { ...theme.typography.caption, display: "block", color: theme.colors.text.secondary }
}));

const Totals = styled.dl(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
  gap: theme.spacing.px12,
  marginTop: theme.spacing.px20,
  "& div": { display: "flex", flexDirection: "column-reverse", gap: theme.spacing.px4 },
  "& dt": { ...theme.typography.caption, color: theme.colors.text.secondary },
  "& dd": theme.typography.heading
}));

const Settings = styled.div(({ theme }) => ({
  display: "grid",
  gap: theme.spacing.px12,
  paddingTop: theme.spacing.px20,
  borderTop: `1px solid ${theme.colors.border}`,
  "& > strong": theme.typography.subtitle,
  "& p": { ...theme.typography.caption, color: theme.colors.text.secondary },
  "@media (min-width: 901px)": {
    "[data-layout=wide] > &": {
      paddingTop: theme.spacing.none,
      borderTop: 0,
      paddingLeft: theme.spacing.px32,
      borderLeft: `1px solid ${theme.colors.border}`
    }
  }
}));

const StatusList = styled.ul(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  rowGap: theme.spacing.none,
  columnGap: theme.spacing.px8,
  "& li": {
    ...theme.typography.label,
    display: "flex",
    alignItems: "center",
    gap: theme.spacing.px8,
    minHeight: 32
  },
  "& span": {
    display: "grid",
    placeItems: "center",
    width: 16,
    height: 16,
    backgroundColor: theme.colors.action.primary,
    borderRadius: theme.radius.small
  }
}));

const Actions = styled.div(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
  gap: theme.spacing.px8,
  "& button": { paddingInline: theme.spacing.px4 },
  "@media (max-width: 340px)": { gridTemplateColumns: "minmax(0, 1fr)" }
}));

export function ExampleSummary({ wide = false }: { wide?: boolean }) {
  return (
    <Summary data-layout={wide ? "wide" : "stacked"} role="group" aria-label="기여 요약 및 공개 설정 예시">
      <div>
        <Profile>
          <img src="/landing/octocat.png" width={40} height={40} alt="" />
          <div><strong>Octocat</strong><span>@octocat</span></div>
        </Profile>
        <Totals>
          {totals.map(({ label, value }) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </Totals>
      </div>
      <Settings>
        <strong>공개 포트폴리오에 표시할 PR</strong>
        <StatusList aria-label="공개로 선택한 PR 상태">
          {totals.slice(1).map(({ label }) => (
            <li key={label}>
              <span><img src="/landing/check.svg" width={12} height={12} alt="" /></span>
              {label}
            </li>
          ))}
        </StatusList>
        <p>선택한 상태의 PR만 공개 페이지와 새 공유 링크에 표시돼요.</p>
        <Actions>
          <ActionButton type="button" variant="secondary" disabled>공개 화면 미리보기</ActionButton>
          <ActionButton type="button" disabled>
            <img src="/landing/clipboard.svg" width={20} height={20} alt="" />
            공유 링크 복사
          </ActionButton>
        </Actions>
      </Settings>
    </Summary>
  );
}
