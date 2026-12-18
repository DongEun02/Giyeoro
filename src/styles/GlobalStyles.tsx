"use client";

import { Global } from "@emotion/react";

export function GlobalStyles() {
  return (
    <Global
      styles={theme => ({
        "@layer reset": {
          "*, ::before, ::after": {
            boxSizing: "border-box",
            margin: 0,
            padding: 0,
            border: "0 solid"
          },
          html: {
            lineHeight: 1.5,
            WebkitTextSizeAdjust: "100%",
            WebkitTapHighlightColor: "transparent"
          },
          body: {
            backgroundColor: theme.colors.background.surface,
            fontFamily: theme.fontFamily.legacyBody
          },
          "h1, h2, h3, h4, h5, h6": { fontSize: "inherit", fontWeight: "inherit" },
          a: { color: "inherit", textDecoration: "inherit" },
          "b, strong": { fontWeight: "bolder" },
          small: { fontSize: "80%" },
          "ol, ul": { listStyle: "none" },
          "img, svg": { display: "block", verticalAlign: "middle" },
          img: { maxWidth: "100%", height: "auto" },
          "button, input": {
            font: "inherit",
            color: "inherit",
            borderRadius: 0,
            backgroundColor: "transparent"
          },
          "button, a, input": { letterSpacing: 0 }
        }
      })}
    />
  );
}
