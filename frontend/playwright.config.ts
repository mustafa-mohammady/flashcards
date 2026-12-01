import { defineConfig } from "@playwright/test";

// End-to-end test: a real browser uses the real page and the real backend.
export default defineConfig({
  testDir: "./e2e",
  // Before the tests: create a logged-in test user (only here, never in the app)
  globalSetup: "./e2e/global-setup.ts",
  // After the tests: delete the test user and their cards again
  globalTeardown: "./e2e/global-teardown.ts",
  use: {
    baseURL: "http://localhost:5173",
    channel: "chrome", // use the installed Google Chrome, no browser download
    storageState: "./e2e/.auth/user.json", // the session cookie from the global setup
  },
  // Start backend and frontend if they are not running yet
  webServer: [
    {
      command: "npm run dev",
      cwd: "../backend",
      url: "http://localhost:3001/api/health",
      reuseExistingServer: true,
    },
    {
      command: "npm run dev",
      url: "http://localhost:5173",
      reuseExistingServer: true,
    },
  ],
});
