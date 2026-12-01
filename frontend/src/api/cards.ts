import { mutate } from "swr";
import type { Card, CardInput } from "../types";

// If the API answers with an error, throw it with the API's message
async function checkResponse(response: Response) {
  // 401: the session has ended (e.g. expired while the page was open).
  // Go to the login page with a short message instead of showing a broken list.
  if (response.status === 401) {
    window.location.assign("/login?expired=1");
    throw new Error("Your session has ended. Please log in again.");
  }

  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error ?? "Something went wrong");
  }
}

// Used by SWR to load the cards: useSWR("/api/cards", fetchCards)
export async function fetchCards(url: string): Promise<Card[]> {
  const response = await fetch(url);
  await checkResponse(response);
  return response.json();
}

export async function createCard(input: CardInput): Promise<Card> {
  const response = await fetch("/api/cards", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  await checkResponse(response);
  return response.json();
}

// PUT replaces all four fields: question, answer, topic and known
export async function updateCard(
  id: string,
  card: CardInput & { known: boolean },
): Promise<Card> {
  const response = await fetch(`/api/cards/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(card),
  });
  await checkResponse(response);
  return response.json();
}

export async function deleteCard(id: string): Promise<void> {
  const response = await fetch(`/api/cards/${id}`, { method: "DELETE" });
  await checkResponse(response);
}

// Load every card list again (all of them, also the filtered ones like
// "/api/cards?known=false"), e.g. after adding, editing or deleting a card
export function reloadCards() {
  mutate((key) => typeof key === "string" && key.startsWith("/api/cards"));
}
