import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createCard } from "../api/cards";
import { CardForm } from "./CardForm";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("CardForm", () => {
  it("shows the error message when the API answers 400", async () => {
    // No backend: fetch answers like the API does for an invalid card
    const fakeFetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ error: "Question is required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      }),
    );
    vi.stubGlobal("fetch", fakeFetch);

    render(
      <CardForm
        title="Add a card"
        submitLabel="Add card"
        onSubmit={async (input) => {
          await createCard(input);
        }}
      />,
    );

    await userEvent.type(
      screen.getByLabelText("Answer"),
      "An answer without a question",
    );
    await userEvent.click(screen.getByRole("button", { name: "Add card" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Question is required",
    );
    expect(fakeFetch).toHaveBeenCalledWith(
      "/api/cards",
      expect.objectContaining({ method: "POST" }),
    );
  });
});
