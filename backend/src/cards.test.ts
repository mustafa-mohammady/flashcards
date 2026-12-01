import { afterEach, describe, expect, it, vi } from "vitest";
import request from "supertest";
import { app } from "./app.js";
import { auth } from "./lib/auth.js";
import { Card } from "./models/Card.js";

// Pretend a user is logged in: the session lookup returns this user.
// (No real login and no real database in these tests.)
function loginAs(userId: string) {
  vi.spyOn(auth.api, "getSession").mockResolvedValue({
    user: { id: userId, name: "Test User" },
    session: {},
  } as never);
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("card routes", () => {
  it("answers 401 without a login", async () => {
    vi.spyOn(auth.api, "getSession").mockResolvedValue(null);

    const res = await request(app).get("/api/cards");

    expect(res.status).toBe(401);
    expect(res.body).toEqual({ error: "Not logged in" });
  });

  it("answers 400 for an invalid card", async () => {
    loginAs("user-a");
    const create = vi.spyOn(Card, "create").mockResolvedValue({} as never); // never touches a database

    const res = await request(app).post("/api/cards").send({ question: "   ", answer: "An answer" });

    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: "Question is required" });
    expect(create).not.toHaveBeenCalled(); // nothing was saved
  });

  it("does not let a user reach the card of another user (404)", async () => {
    // User B is logged in and tries to delete a card of user A.
    // The database finds no card with this id AND owner "user-b".
    loginAs("user-b");
    const findOneAndDelete = vi.spyOn(Card, "findOneAndDelete").mockResolvedValue(null);
    const cardOfUserA = "6740c1f0a1b2c3d4e5f60718";

    const res = await request(app).delete(`/api/cards/${cardOfUserA}`);

    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: "Card not found" });
    // The search always includes the logged-in user as owner
    expect(findOneAndDelete).toHaveBeenCalledWith({ _id: cardOfUserA, owner: "user-b" });
  });
});
