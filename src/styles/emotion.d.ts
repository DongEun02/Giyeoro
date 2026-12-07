import "@emotion/react";
import type { GiyeoroTheme } from "./theme";
declare module "@emotion/react" {
  export interface Theme extends GiyeoroTheme {}
}
