import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, expect, it, vi } from "vitest";
import App from "./App";

// No backend in tests: pretend nobody is logged in
vi.mock("./lib/authClient", () => ({
  authClient: {
    useSession: () => ({ data: null, isPending: false, error: null }),
  },
}));

describe("App", () => {
  it("shows the GitHub login button when nobody is logged in", () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("button", { name: /log in with github/i }),
    ).toBeInTheDocument();
  });
});
