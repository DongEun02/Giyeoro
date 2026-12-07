"use client";

import { useState, type ReactNode } from "react";
import createCache from "@emotion/cache";
import { CacheProvider, ThemeProvider } from "@emotion/react";
import { useServerInsertedHTML } from "next/navigation";
import { theme } from "../styles/theme";

export function EmotionRegistry({ children }: { children: ReactNode }) {
  const [{ cache, flush }] = useState(() => {
    const cache = createCache({ key: "giyeoro" });
    cache.compat = true;
    const originalInsert = cache.insert;
    let pending: string[] = [];
    cache.insert = (...args) => {
      const serialized = args[1];
      if (cache.inserted[serialized.name] === undefined) pending.push(serialized.name);
      return originalInsert(...args);
    };
    return { cache, flush: () => { const names = pending; pending = []; return names; } };
  });
  useServerInsertedHTML(() => {
    const names = flush();
    if (!names.length) return null;
    const css = names.map(name => cache.inserted[name]).filter(value => typeof value === "string").join("");
    return <style data-emotion={`${cache.key} ${names.join(" ")}`} dangerouslySetInnerHTML={{ __html: css }} />;
  });
  return <CacheProvider value={cache}><ThemeProvider theme={theme}>{children}</ThemeProvider></CacheProvider>;
}
