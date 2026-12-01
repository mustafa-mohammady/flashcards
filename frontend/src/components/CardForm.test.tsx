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
    // No backend: fetch answers 400, like the API does for an invalid card
    const fakeFetch = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({ error: "Invalid card (message from the API)" }),
        {
          status: 400,
          headers: { "Content-Type": "application/json" },
        },
      ),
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

    // A card that passes the checks in the form, so it is sent to the API
    await userEvent.type(screen.getByLabelText("Question"), "What is SWR?");
    await userEvent.type(
      screen.getByLabelText("Answer"),
      "A data fetching library",
    );
    await userEvent.click(screen.getByRole("button", { name: "Add card" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Invalid card (message from the API)",
    );
    expect(fakeFetch).toHaveBeenCalledWith(
      "/api/cards",
      expect.objectContaining({ method: "POST" }),
    );
  });
});
