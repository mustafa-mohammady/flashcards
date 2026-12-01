import express, { type NextFunction, type Request, type Response } from "express";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./lib/auth.js";
import { requireAuth } from "./middleware/requireAuth.js";
import { cardsRouter } from "./routes/cards.js";

export const app = express();

// Better Auth handles all /api/auth/... routes (GitHub login, callback, logout).
// It must come before express.json(), because it reads the body itself.
app.all("/api/auth/*splat", toNodeHandler(auth));

// Read JSON request bodies (req.body)
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// The logged-in user (401 when not logged in)
app.get("/api/me", requireAuth, (req, res) => {
  res.json(res.locals.user);
});

// Card routes: /api/cards
app.use("/api/cards", cardsRouter);

// Any route that does not exist
app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

// Central error handler: every error ends here and gets the { error } shape
app.use((err: Error & { status?: number }, req: Request, res: Response, next: NextFunction) => {
  console.error(err);
  const status = err.status ?? 500;
  res.status(status).json({ error: status === 500 ? "Something went wrong" : err.message });
});
