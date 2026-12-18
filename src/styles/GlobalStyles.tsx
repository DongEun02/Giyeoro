"use client";

import { Global } from "@emotion/react";

export function GlobalStyles() {
  return (
    <Global
      styles={theme => ({
        "*": { boxSizing: "border-box" },
        body: {
          margin: theme.spacing.none,
          backgroundColor: theme.colors.background.surface,
          fontFamily: theme.fontFamily.legacyBody
        },
        "button, a, input": { letterSpacing: 0 },
        "button, a": { WebkitTapHighlightColor: "transparent" }
      })}
    />
  );
}
