import express, { type NextFunction, type Request, type Response } from "express";

export const app = express();

// Read JSON request bodies (req.body)
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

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
