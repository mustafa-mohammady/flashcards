import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Fake values, so the tests never read your real .env
    // (MongoDB connects only when used, so no test touches a database)
    env: {
      MONGODB_URI: "mongodb://localhost:27017/flashcards-test",
      BETTER_AUTH_SECRET: "test-secret-test-secret-test-secret",
      BETTER_AUTH_URL: "http://localhost:5173",
      GITHUB_CLIENT_ID: "test-client-id",
      GITHUB_CLIENT_SECRET: "test-client-secret",
    },
  },
});
