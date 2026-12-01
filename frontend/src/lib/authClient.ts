import { createAuthClient } from "better-auth/react";

// Connects to Better Auth on the backend. No URL needed: the page calls
// /api/auth/... on its own address and Vite forwards it to the backend.
export const authClient = createAuthClient();
