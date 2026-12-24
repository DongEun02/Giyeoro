import styled from "@emotion/styled";
import type { GiyeoroTheme } from "../styles/theme";

const mobile = "@media (max-width: 780px)";
const narrow = "@media (max-width: 520px)";
const listMobile = "@media (max-width: 720px)";

const pageWidth = ({ theme }: { theme: GiyeoroTheme }) =>
  `min(${theme.appShell.contentWidth}px, calc(100% - 2 * ${theme.spacing.px16}px))`;

const eyebrow = {
  color: "#ff6f5c",
  fontSize: 9,
  fontWeight: 800,
  letterSpacing: ".08em",
  textTransform: "uppercase" as const
};

export const PortfolioLayout = styled.div(({ theme }) => ({
  width: pageWidth({ theme }),
  marginInline: "auto",
  paddingBlock: `${theme.spacing.px24}px ${theme.spacing.px80}px`,
  display: "grid",
  gap: 54,
  color: theme.appShell.ink,
  "& :is(a, button):focus-visible": {
    outline: `2px solid ${theme.colors.action.primary}`,
    outlineOffset: -2
  },
  [mobile]: { gap: theme.spacing.px40 }
}));

export const PortfolioHero = styled.section(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr) minmax(260px, 370px)",
  alignItems: "end",
  gap: theme.spacing.px48,
  paddingBlock: `${theme.spacing.px32}px ${theme.spacing.px40}px`,
  borderBottom: "1px solid #e1e2e3",
  [mobile]: { gridTemplateColumns: "minmax(0, 1fr)", alignItems: "start", gap: theme.spacing.px24 },
  "& > p": { padding: "16px 18px", borderRadius: 9, background: "#f5f5f5", color: "#686868", fontSize: 10, lineHeight: 1.7 }
}));

export const PortfolioProfile = styled.div(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing.px20,
  minWidth: 0,
  "& > div > span": eyebrow,
  "& h1": { marginTop: theme.spacing.px8, fontSize: 30, fontWeight: 800, lineHeight: 1.3, overflowWrap: "anywhere" },
  "& > div > a": {
    display: "inline-flex",
    alignItems: "center",
    gap: theme.spacing.px4,
    marginTop: theme.spacing.px8,
    color: "#777",
    fontSize: 10,
    fontWeight: 700,
    "&:hover": { color: theme.appShell.ink }
  },
  [narrow]: {
    alignItems: "flex-start",
    flexDirection: "column",
    "& h1": { fontSize: 24 }
  }
}));

export const PortfolioAvatar = styled.a(({ theme }) => ({
  display: "block",
  width: 72,
  height: 72,
  flexShrink: 0,
  overflow: "hidden",
  border: "1px solid #e4e4e4",
  borderRadius: theme.radius.pill,
  background: "#f5f5f5",
  "& img, & svg": { width: "100%", height: "100%", objectFit: "cover" }
}));

export const PortfolioStats = styled.section(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
  borderBlock: "1px solid #e1e2e3",
  "& > div": { padding: "24px 18px", borderInlineEnd: "1px solid #eee", textAlign: "center" },
  "& > div:last-child": { borderInlineEnd: 0 },
  "& strong, & span": { display: "block" },
  "& strong": { fontSize: 24, lineHeight: 1, overflowWrap: "anywhere" },
  "& span": { marginTop: theme.spacing.px8, color: "#777", fontSize: 9 },
  [narrow]: {
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    "& > div:nth-of-type(2)": { borderInlineEnd: 0 },
    "& > div:nth-of-type(-n+2)": { borderBottom: "1px solid #eee" }
  }
}));

export const PortfolioContributions = styled.section(({ theme }) => ({
  marginTop: theme.spacing.px48,
  "& > header": {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "end",
    gap: theme.spacing.px20,
    paddingBottom: theme.spacing.px16
  },
  "& > header span": eyebrow,
  "& > header > strong": { color: "#888", fontSize: 10 },
  "& h2": { fontSize: 20, fontWeight: 700, letterSpacing: "-.035em" }
}));

export const PortfolioProjects = styled.div(({ theme }) => ({ display: "grid", gap: theme.spacing.px16 }));

export const PortfolioProject = styled.article(({ theme }) => ({
  overflow: "hidden",
  background: theme.colors.background.surface,
  border: "1px solid #e0e5e1",
  borderRadius: theme.radius.card,
  "& > header": {
    display: "grid",
    gridTemplateColumns: "52px minmax(0, 1fr) auto",
    alignItems: "center",
    gap: theme.spacing.px16,
    padding: "22px 24px",
    "& > img": { width: 52, height: 52, border: "1px solid #e4e8e5", borderRadius: 13, objectFit: "cover" },
    "& > div > span": { color: "#32805b", fontSize: 11, fontWeight: 750 },
    "& h3": { margin: "3px 0 5px", fontSize: 18, fontWeight: 600, letterSpacing: "-.025em", overflowWrap: "anywhere" },
    "& p": { color: "#7a837e", fontSize: 12 },
    [listMobile]: {
      gridTemplateColumns: "44px minmax(0, 1fr)",
      padding: theme.projectList.padding,
      "& > img": { width: 44, height: 44 }
    }
  },
  "& > button": { width: "100%", padding: 11, background: "#fafbfa", color: "#52645b", fontWeight: 700, cursor: "pointer" }
}));

export const PortfolioDiff = styled.div(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifySelf: "end",
  gap: theme.spacing.px8,
  fontVariantNumeric: "tabular-nums",
  whiteSpace: "nowrap",
  lineHeight: 1,
  "&& > span": { fontSize: 13, fontWeight: 700 },
  "&& > span:first-of-type": { color: theme.colors.status.open },
  "&& > span:last-of-type": { color: theme.colors.status.closed },
  [listMobile]: { gridColumn: 2 }
}));

export const PortfolioPrList = styled.div(({ theme }) => ({
  borderTop: "1px solid #edf0ed",
  "& > a": {
    display: "grid",
    gridTemplateColumns: "64px minmax(0, 1fr) auto 18px",
    alignItems: "center",
    gap: theme.spacing.px12,
    padding: `${theme.projectList.pullRequestPaddingBlock}px ${theme.spacing.px24}px`,
    borderBottom: "1px solid #f0f2f0",
    "&:hover": { background: "#f8faf8" },
    "& span": { fontSize: 11, fontWeight: 800, color: theme.colors.status.merged },
    "& span[data-status='open']": { color: theme.colors.status.open },
    "& span[data-status='closed']": { color: theme.colors.status.closed },
    "& strong": { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", fontSize: 13 },
    "& small": { color: "#858d88" },
    [listMobile]: {
      gridTemplateColumns: "58px minmax(0, 1fr) 16px",
      paddingInline: theme.projectList.padding,
      "& small": { display: "none" }
    }
  }
}));

export const PortfolioEmpty = styled.div(({ theme }) => ({
  minHeight: 300,
  display: "grid",
  alignContent: "center",
  justifyItems: "center",
  gap: theme.spacing.px8,
  padding: `${theme.spacing.px48}px ${theme.spacing.px24}px`,
  border: "1px solid #e4e4e4",
  borderRadius: theme.radius.large,
  background: "#fafafa",
  color: "#777",
  textAlign: "center",
  "& strong": { fontSize: 15, color: "#222" },
  "& p": { fontSize: 10, color: "#888", lineHeight: 1.7 }
}));

export const PortfolioState = styled(PortfolioEmpty)(({ theme }) => ({
  width: pageWidth({ theme }),
  margin: `${theme.spacing.px32}px auto`,
  "& h1, & strong": { fontSize: 18, fontWeight: 700, color: "#222" },
  "& p": { fontSize: 13 },
  "&[role='alert'] > svg": { color: "#b83c2e" },
  "& a": {
    marginTop: theme.spacing.px12,
    padding: `${theme.spacing.px8}px ${theme.spacing.px16}px`,
    borderRadius: theme.radius.medium,
    background: theme.appShell.ink,
    color: theme.colors.text.inverse,
    fontSize: 12,
    fontWeight: 800
  }
}));
