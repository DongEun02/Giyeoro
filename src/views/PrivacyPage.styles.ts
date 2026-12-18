"use client";

import styled from "@emotion/styled";

export const PrivacyArticle = styled.article(({ theme }) => ({
  width: `min(840px, calc(100% - 2 * ${theme.spacing.px20}px))`,
  marginInline: "auto",
  paddingBlock: `${theme.spacing.px64}px ${theme.spacing.px80}px`,
  color: theme.colors.text.primary,
  [theme.appShell.media.compact]: { paddingBlock: theme.spacing.px40 }
}));

export const PrivacyHeading = styled.header(({ theme }) => ({
  display: "grid",
  gap: theme.spacing.px8,
  paddingBottom: theme.spacing.px32,
  borderBottom: `1px solid ${theme.colors.border}`,
  "& > span": {
    ...theme.typography.caption,
    color: theme.colors.action.primary,
    fontWeight: 800,
    letterSpacing: ".12em",
    textTransform: "uppercase"
  },
  "& h1": { ...theme.typography.display, fontSize: "clamp(32px, 6vw, 48px)", letterSpacing: "-.045em" },
  "& p": { ...theme.typography.lead, color: theme.colors.text.secondary },
  "& small": { ...theme.typography.caption, color: theme.colors.text.tertiary }
}));

export const PrivacyContent = styled.div(({ theme }) => ({
  display: "grid",
  gap: theme.spacing.px40,
  paddingTop: theme.spacing.px40,
  "& section": { display: "grid", gap: theme.spacing.px12, scrollMarginTop: theme.spacing.px80 },
  "& h2": theme.typography.title,
  "& p, & li": { ...theme.typography.body, color: theme.colors.text.secondary, lineHeight: 1.8 },
  "& ul": { listStyle: "disc", paddingInlineStart: theme.spacing.px24 },
  "& a": {
    ...theme.typography.body,
    justifySelf: "start",
    color: theme.colors.action.primary,
    fontWeight: 700,
    overflowWrap: "anywhere",
    textDecoration: "underline",
    "&:focus-visible": { outline: `2px solid ${theme.colors.action.primary}`, outlineOffset: 3 }
  }
}));
