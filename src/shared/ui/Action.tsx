"use client";

import styled from "@emotion/styled";
import Link from "next/link";
import type { GiyeoroTheme } from "../../styles/theme";

type ActionStyleProps = {
  variant?: "primary" | "secondary";
};

const actionStyles = ({ theme, variant = "primary" }: ActionStyleProps & { theme: GiyeoroTheme }) => ({
  ...theme.typography.label,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: theme.spacing.px8,
  minHeight: 44,
  paddingInline: theme.spacing.px16,
  borderRadius: theme.radius.medium,
  border: `1px solid ${variant === "secondary" ? theme.colors.border : "transparent"}`,
  backgroundColor: variant === "secondary" ? theme.colors.background.surface : theme.colors.action.primary,
  color: variant === "secondary" ? theme.colors.text.primary : theme.colors.text.inverse,
  textAlign: "center" as const,
  textDecoration: "none",
  "& img": { flex: "none" },
  "&:not(:disabled):hover": {
    backgroundColor: variant === "secondary" ? theme.colors.action.selected : theme.colors.action.hover
  },
  "&:focus-visible": {
    outline: `2px solid ${theme.colors.action.primary}`,
    outlineOffset: 3
  }
});

export const ActionLink = styled(Link, {
  shouldForwardProp: prop => prop !== "variant"
})<ActionStyleProps>(props => actionStyles(props));

export const ActionButton = styled.button<ActionStyleProps>(props => actionStyles(props));
