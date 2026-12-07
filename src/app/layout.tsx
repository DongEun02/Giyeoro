import type { ReactNode } from "react";
import { AppShell } from "./AppShell";
import { EmotionRegistry } from "./EmotionRegistry";
import { getPageMetadata } from "../services/seo";
import "../styles.css";

export const metadata = {
  ...getPageMetadata("/"),
  metadataBase: new URL("https://giyeoro.vercel.app"),
  icons: { icon: "/favicon.svg" },
  verification: { google: "nzfheBTGcOptek4QnlyIf8xDQTsSXwRzcq1w-3x49nc" }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="ko"><body><EmotionRegistry><AppShell>{children}</AppShell></EmotionRegistry></body></html>;
}
