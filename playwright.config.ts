import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: "list",
  use: { baseURL: "http://127.0.0.1:5173", trace: "retain-on-failure" },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile-chromium", use: { ...devices["Pixel 7"] } }
  ],
  webServer: {
    command: "npm run build && npm run start",
    url: "http://127.0.0.1:5173",
    reuseExistingServer: false,
    timeout: 180000,
    env: {
      DATABASE_URL: "", DATABASE_URL_UNPOOLED: "", GITHUB_TOKEN: "",
      GITHUB_OAUTH_CLIENT_ID: "test-client", GITHUB_OAUTH_CLIENT_SECRET: "test-secret",
      AUTH_SESSION_SECRET: "test-session-secret-with-more-than-32-characters",
      APP_URL: "http://127.0.0.1:5173", NEXT_PUBLIC_GA_MEASUREMENT_ID: ""
    }
  }
});
