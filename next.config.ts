import type { NextConfig } from "next";

const config: NextConfig = {
  compiler: { emotion: true },
  // Keep the existing Node ESM .js imports while reusing TypeScript services.
  webpack(config) {
    config.resolve.extensionAlias = { ...config.resolve.extensionAlias, ".js": [".ts", ".tsx", ".js"] };
    return config;
  }
};
export default config;
