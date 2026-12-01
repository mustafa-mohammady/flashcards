// TEST SETUP ONLY: logs in a test user without GitHub.
// This file is only used by Playwright. It is not part of the app, so the
// app itself still has no way to log in without GitHub.
import { createHmac } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

export const TEST_USER_EMAIL = "e2e-test-user@example.com";

export default async function globalSetup() {
  // MONGODB_URI and BETTER_AUTH_SECRET: the same values as in backend/.env
  process.loadEnvFile(".env.e2e");
  const secret = process.env.BETTER_AUTH_SECRET!;
  const client = new MongoClient(process.env.MONGODB_URI!);

  // A Better Auth instance that exists only here. It uses the same database
  // and secret as the backend, so the backend accepts the session it creates.
  const auth = betterAuth({
    baseURL: "http://localhost:5173",
    secret,
    database: mongodbAdapter(client.db(), { client }),
  });
  const { internalAdapter } = await auth.$context;

  // Create the test user (or reuse it) and a new session for it
  const existing = await internalAdapter.findUserByEmail(TEST_USER_EMAIL);
  const user =
    existing?.user ??
    (await internalAdapter.createUser(
      { name: "E2E Test User", email: TEST_USER_EMAIL, emailVerified: false },
      { method: "admin" }, // created by the test setup, not by a login
    ));
  const session = await internalAdapter.createSession(user.id);

  // The cookie is signed like Better Auth does it: "<token>.<signature>"
  const signature = createHmac("sha256", secret)
    .update(session.token)
    .digest("base64");

  // Save the cookie, so every test starts logged in
  mkdirSync("e2e/.auth", { recursive: true });
  writeFileSync(
    "e2e/.auth/user.json",
    JSON.stringify({
      cookies: [
        {
          name: "better-auth.session_token",
          value: encodeURIComponent(`${session.token}.${signature}`),
          domain: "localhost",
          path: "/",
          expires: -1,
          httpOnly: true,
          secure: false,
          sameSite: "Lax",
        },
      ],
      origins: [],
    }),
  );

  // Better Auth creates database indexes in the background on first use.
  // Give it a moment before closing the connection.
  await new Promise((resolve) => setTimeout(resolve, 1000));
  await client.close();
}
