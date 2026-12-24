import styled from "@emotion/styled";

const narrow = "@media (max-width: 820px)";
const mobile = "@media (max-width: 520px)";

export const DashboardSurface = styled.div(({ theme }) => ({
  minHeight: "100%",
  background: theme.colors.background.page,
  color: theme.colors.text.primary
}));

export const DashboardContent = styled.div(({ theme }) => ({
  width: `min(1120px, calc(100% - 2 * ${theme.spacing.px16}px))`,
  marginInline: "auto",
  display: "grid",
  gap: theme.spacing.px24,
  paddingBlock: `${theme.spacing.px48}px ${theme.spacing.px64}px`,
  [mobile]: { paddingBlock: `${theme.spacing.px32}px ${theme.spacing.px40}px` },
  "& button:not(:disabled)": { cursor: "pointer" },
  "& button:disabled, & fieldset:disabled": { opacity: 0.6 },
  "& :is(button, a, input):focus-visible": {
    outline: `2px solid ${theme.colors.action.primary}`,
    outlineOffset: 3
  }
}));

export const DashboardHeading = styled.header(({ theme }) => ({
  display: "grid",
  gap: theme.spacing.px8,
  "& > span": { ...theme.typography.label, color: theme.colors.text.secondary },
  "& h1": theme.typography.heading,
  "& p": { ...theme.typography.body, color: theme.colors.text.secondary }
}));

export const SyncBanner = styled.section(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr) auto",
  alignItems: "center",
  gap: theme.spacing.px24,
  padding: `${theme.spacing.px16}px ${theme.spacing.px24}px`,
  borderRadius: theme.radius.large,
  background: theme.colors.action.selected,
  "& h2": { ...theme.typography.subtitle, color: theme.colors.action.primary },
  "& p": { ...theme.typography.caption, color: theme.colors.text.secondary },
  "& > div": { display: "grid", gap: theme.spacing.px4 },
  "& [role='alert']": { gridColumn: "1 / -1", color: theme.colors.status.closed },
  [mobile]: {
    gridTemplateColumns: "minmax(0, 1fr)",
    gap: theme.spacing.px8,
    paddingInline: theme.spacing.px20,
    "& button": { justifySelf: "start" }
  }
}));

export const SummaryCard = styled.section(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr) minmax(0, 413px)",
  alignItems: "center",
  gap: theme.spacing.px32,
  padding: theme.spacing.px24,
  border: `1px solid ${theme.colors.border}`,
  borderRadius: theme.radius.large,
  background: theme.colors.background.surface,
  [narrow]: {
    gridTemplateColumns: "minmax(0, 1fr)",
    gap: theme.spacing.px20,
    padding: theme.spacing.px20
  }
}));

export const ProfileAndMetrics = styled.div(({ theme }) => ({
  minWidth: 0,
  display: "grid",
  gap: theme.spacing.px20,
  "& .mypage-profile": {
    display: "flex",
    alignItems: "center",
    gap: theme.spacing.px12,
    overflowWrap: "anywhere"
  },
  "& .mypage-profile a": { flexShrink: 0, borderRadius: theme.radius.medium },
  "& .mypage-profile img": { borderRadius: theme.radius.medium },
  "& .mypage-profile strong": { display: "block", ...theme.typography.subtitle },
  "& .mypage-profile span, & .contribution-summary-stats span": {
    display: "block",
    ...theme.typography.caption,
    color: theme.colors.text.secondary
  },
  "& .contribution-summary-stats": {
    display: "grid",
    gridAutoFlow: "column",
    gridAutoColumns: "minmax(0, 1fr)",
    gap: theme.spacing.px24,
    [narrow]: { gap: theme.spacing.px12 },
    "& strong": { display: "block", ...theme.typography.heading, overflowWrap: "anywhere" },
    "& span": { marginTop: theme.spacing.px4 }
  }
}));

export const ShareSettings = styled.div(({ theme }) => ({
  display: "grid",
  gap: theme.spacing.px12,
  minWidth: 0,
  borderInlineStart: `1px solid ${theme.colors.border}`,
  paddingInlineStart: theme.spacing.px32,
  "& fieldset": { minWidth: 0 },
  "& legend": { ...theme.typography.subtitle, marginBottom: theme.spacing.px12 },
  "& .portfolio-share-statuses": {
    display: "flex",
    flexWrap: "wrap",
    columnGap: theme.spacing.px12,
    [mobile]: { columnGap: theme.spacing.px8 }
  },
  "& label": {
    ...theme.typography.label,
    display: "inline-flex",
    alignItems: "center",
    minHeight: 32,
    gap: theme.spacing.px8,
    cursor: "pointer"
  },
  "& input": {
    appearance: "none",
    width: 16,
    height: 16,
    flex: "none",
    border: `1px solid ${theme.colors.text.tertiary}`,
    borderRadius: theme.radius.small,
    cursor: "inherit",
    "&:checked": {
      borderColor: theme.colors.action.primary,
      background: `${theme.colors.action.primary} url(/dashboard/check.svg) center no-repeat`
    },
    "@media (forced-colors: active)": { appearance: "auto" }
  },
  "& p, & small": { ...theme.typography.caption, color: theme.colors.text.secondary },
  "& .portfolio-share-controls": {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: theme.spacing.px12,
    "& button": { overflowWrap: "anywhere" },
    [mobile]: { gap: theme.spacing.px8, "& button": { paddingInline: theme.spacing.px8 } },
    "@media (max-width: 350px)": { gridTemplateColumns: "minmax(0, 1fr)" }
  },
  [narrow]: {
    borderInlineStart: 0,
    paddingInlineStart: 0,
    borderTop: `1px solid ${theme.colors.border}`,
    paddingTop: theme.spacing.px20
  }
}));

export const ListHeading = styled.div(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: theme.spacing.px24,
  "& h2": theme.typography.title,
  "& .contribution-status-filters": {
    display: "flex",
    flexWrap: "wrap",
    gap: theme.spacing.px8,
    [mobile]: { gap: theme.spacing.px4 }
  },
  "& button": {
    ...theme.typography.label,
    display: "inline-flex",
    alignItems: "center",
    gap: theme.spacing.px8,
    minHeight: 40,
    paddingInline: theme.spacing.px16,
    border: `1px solid ${theme.colors.border}`,
    borderRadius: theme.radius.medium,
    color: theme.colors.text.secondary,
    background: theme.colors.background.surface,
    "&:hover, &[aria-pressed='true']": {
      color: theme.colors.action.selectedText,
      background: theme.colors.action.selected
    },
    "&[aria-pressed='true']": { borderColor: theme.colors.action.primary },
    [mobile]: { paddingInline: theme.spacing.px8 }
  },
  "& button span": theme.typography.caption,
  [mobile]: { flexDirection: "column", alignItems: "flex-start", gap: theme.spacing.px16 }
}));

export const DashboardNotice = styled.div(({ theme }) => ({
  ...theme.typography.body,
  display: "grid",
  justifyItems: "start",
  gap: theme.spacing.px12,
  padding: theme.spacing.px24,
  border: `1px solid ${theme.colors.border}`,
  borderRadius: theme.radius.large,
  background: theme.colors.background.surface,
  "& h1": theme.typography.heading,
  "& p": { color: theme.colors.text.secondary },
  "&[role='alert']": { borderColor: theme.colors.status.closed }
}));
