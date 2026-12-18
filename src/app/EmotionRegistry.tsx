"use client";

import { useState, type ReactNode } from "react";
import createCache from "@emotion/cache";
import { CacheProvider, ThemeProvider } from "@emotion/react";
import { useServerInsertedHTML } from "next/navigation";
import { GlobalStyles } from "../styles/GlobalStyles";
import { theme } from "../styles/theme";

export function EmotionRegistry({ children }: { children: ReactNode }) {
  const [{ cache, flush }] = useState(() => {
    const cache = createCache({ key: "giyeoro" });
    cache.compat = true;
    const originalInsert = cache.insert;
    let pending: { name: string; global: boolean }[] = [];
    cache.insert = (...args) => {
      const [selector, { name }] = args;
      if (cache.inserted[name] === undefined) {
        pending.push({ name, global: !selector });
      }
      return originalInsert(...args);
    };
    return {
      cache,
      flush: () => {
        const styles = pending;
        pending = [];
        return styles;
      }
    };
  });
  useServerInsertedHTML(() => {
    const styles = flush();
    const globalStyles = styles.filter(style => style.global);
    const names = styles.filter(style => !style.global).map(style => style.name);
    const css = names.map(name => cache.inserted[name]).filter(value => typeof value === "string").join("");
    return (
      <>
        {globalStyles.map(({ name }) => {
          const globalCss = cache.inserted[name];
          if (typeof globalCss !== "string") return null;
          // Emotion Global hydrates its own server-rendered style tag.
          return (
            <style key={name} data-emotion={`${cache.key}-global ${name}`} dangerouslySetInnerHTML={{ __html: globalCss }} />
          );
        })}
        {css && <style data-emotion={`${cache.key} ${names.join(" ")}`} dangerouslySetInnerHTML={{ __html: css }} />}
      </>
    );
  });
  return (
    <CacheProvider value={cache}>
      <ThemeProvider theme={theme}>
        <GlobalStyles />
        {children}
      </ThemeProvider>
    </CacheProvider>
  );
}
