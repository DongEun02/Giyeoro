// Figma: 01 Foundations (3:2), selected Navy; PR meaning colors stay independent.
export const theme = {
  fontFamily: {
    body: '"Noto Sans KR", sans-serif',
    list: 'Inter, "Noto Sans KR", sans-serif',
    legacyBody: 'Inter, Pretendard, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
  },
  colors: {
    background: { page: "#F7F8FA", surface: "#FFFFFF", subtle: "#F0F2F5" },
    text: { primary: "#18181B", secondary: "#5F6672", tertiary: "#68717D", inverse: "#FFFFFF" },
    border: "#E2E5EA",
    action: { primary: "#243B5A", hover: "#172A43", selected: "#F0F3F8", selectedText: "#243B5A" },
    status: { merged: "#8250DF", open: "#1A7F37", closed: "#CF222E" }
  },
  spacing: {
    none: 0,
    px4: 4,
    px8: 8,
    px12: 12,
    px16: 16,
    px20: 20,
    px24: 24,
    px32: 32,
    px40: 40,
    px48: 48,
    px64: 64,
    px80: 80
  },
  // Figma preserves the existing project list's spacing in its preview.
  projectList: {
    padding: 18,
    pullRequestPaddingBlock: 13,
    hideActionPaddingInline: 11
  },
  radius: { none: 0, small: 4, medium: 8, large: 12, card: 16, pill: 999 },
  typography: {
    hero: { fontSize: 64, lineHeight: "80px", fontWeight: 700 },
    display: { fontSize: 40, lineHeight: "56px", fontWeight: 700 },
    heading: { fontSize: 28, lineHeight: "40px", fontWeight: 700 },
    title: { fontSize: 20, lineHeight: "30px", fontWeight: 700 },
    subtitle: { fontSize: 16, lineHeight: "24px", fontWeight: 700 },
    lead: { fontSize: 18, lineHeight: "30px", fontWeight: 400 },
    body: { fontSize: 14, lineHeight: "22px", fontWeight: 400 },
    label: { fontSize: 13, lineHeight: "20px", fontWeight: 500 },
    caption: { fontSize: 12, lineHeight: "18px", fontWeight: 400 },
    metric: { fontSize: 32, lineHeight: "44px", fontWeight: 700 }
  }
};
export type GiyeoroTheme = typeof theme;
