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
  // Existing application chrome uses these values during the visual redesign.
  appShell: {
    contentWidth: 1060,
    brandSize: 30,
    brandGap: 9,
    compactBrandTextSize: 17,
    ink: "#171717",
    selection: { background: "#d5e0f8", text: "#18201d" },
    toast: {
      background: "#1f2933",
      border: "#30363d",
      icon: "#3fb950",
      paddingBlock: 10,
      shadow: "0 10px 15px -3px rgb(0 0 0 / .1), 0 4px 6px -4px rgb(0 0 0 / .1)"
    },
    media: {
      inset: "@media (max-width: 1100px)",
      narrowAccount: "@media (max-width: 820px)",
      mobileNav: "@media (max-width: 780px)",
      hideHeaderMark: "@media (max-width: 620px)",
      compact: "@media (max-width: 520px)"
    },
    header: {
      background: "rgba(255, 255, 255, .96)",
      border: "#eeeeee",
      height: 60,
      narrowHeight: 58,
      mobileTopPadding: 7,
      navHeight: 46,
      navGap: 30,
      navText: "#555555"
    },
    account: {
      height: 34,
      avatarSize: 26,
      gap: 7,
      scrollPadding: 2,
      loginGap: 6,
      loginPadding: 13,
      textSize: 10,
      loginBorder: "#e2e2e2",
      loginHoverBorder: "#bdbdbd",
      loginHoverBackground: "#f7f7f7",
      profileText: "#333333",
      avatarBorder: "#e1e1e1",
      logoutHeight: 28,
      logoutMobilePadding: 6,
      logoutRadius: 6,
      logoutTextSize: 9,
      logoutText: "#777777",
      logoutHoverText: "#222222",
      logoutHoverBackground: "#f4f4f4"
    },
    footer: {
      border: "#e6e6e6",
      color: "#66706b",
      link: "#33433b",
      copyright: "#999999",
      copyrightTextSize: 10,
      linkTextSize: 11,
      paddingTop: 38,
      paddingBottom: 52,
      secondaryGap: 22,
      compactLinkGap: 18
    }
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
