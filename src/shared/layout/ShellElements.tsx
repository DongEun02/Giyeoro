"use client";

import styled from "@emotion/styled";
import { BrandMark } from "../ui/BrandMark";

export const ShellContainer = styled.div(({ theme }) => ({
  width: "100%",
  maxWidth: theme.appShell.contentWidth,
  marginInline: "auto",
  [theme.appShell.media.inset]: { maxWidth: "none", paddingInline: theme.spacing.px24 },
  [theme.appShell.media.compact]: { paddingInline: theme.spacing.px16 }
}));

const Mark = styled.span(({ theme }) => ({
  display: "grid",
  placeItems: "center",
  width: theme.appShell.brandSize,
  height: theme.appShell.brandSize,
  borderRadius: theme.radius.medium,
  color: theme.colors.text.inverse,
  overflow: "hidden",
  "& svg": { display: "block", width: "100%", height: "100%" }
}));

export function ShellBrandMark() {
  return <Mark><BrandMark /></Mark>;
}
