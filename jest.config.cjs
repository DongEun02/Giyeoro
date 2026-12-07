const nextJest = require("next/jest");
const createJestConfig = nextJest({ dir: "./" });
module.exports = async () => ({
  modulePathIgnorePatterns: ["<rootDir>/.vercel/", "<rootDir>/.next/"],
  projects: await Promise.all([
    createJestConfig({ displayName: "unit", modulePathIgnorePatterns: ["<rootDir>/.vercel/", "<rootDir>/.next/"], testEnvironment: "node", testMatch: ["<rootDir>/tests/unit/**/*.test.ts"], moduleNameMapper: { "^([.]{1,2}/.*)[.]js$": "$1" } })(),
    createJestConfig({ displayName: "components", modulePathIgnorePatterns: ["<rootDir>/.vercel/", "<rootDir>/.next/"], testEnvironment: "jsdom", testMatch: ["<rootDir>/tests/components/**/*.test.tsx"], setupFilesAfterEnv: ["<rootDir>/tests/setup.ts"] })()
  ])
});
