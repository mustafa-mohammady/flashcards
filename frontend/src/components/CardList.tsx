import { useState } from "react";
import useSWR from "swr";
import { fetchCards } from "../api/cards";
import { CardItem } from "./CardItem";

export function CardList() {
  const [known, setKnown] = useState(""); // "" = all, "false" = not known, "true" = known
  const [topic, setTopic] = useState(""); // "" = all topics

  // The API does the filtering, e.g. /api/cards?known=false&topic=web
  const params = new URLSearchParams();
  if (known) params.set("known", known);
  if (topic) params.set("topic", topic);
  const url = params.size > 0 ? `/api/cards?${params}` : "/api/cards";

  const {
    data: cards,
    error,
    isLoading,
    mutate,
  } = useSWR(url, fetchCards, {
    keepPreviousData: true, // keep showing the old list while the new one loads
  });

  // All cards (not filtered), to know which topics exist
  const { data: allCards } = useSWR("/api/cards", fetchCards);
  const topics = [
    ...new Set((allCards ?? []).map((card) => card.topic).filter(Boolean)),
  ].sort();

  const selectClass =
    "rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 focus:border-indigo-500 focus:outline-none";

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <select
          aria-label="Filter by known"
          value={known}
          onChange={(e) => setKnown(e.target.value)}
          className={selectClass}
        >
          <option value="">All cards</option>
          <option value="false">Not known yet</option>
          <option value="true">Known</option>
        </select>
        <select
          aria-label="Filter by topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className={selectClass}
        >
          <option value="">All topics</option>
          {topics.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </div>

      {isLoading && (
        <p className="text-center text-slate-500">Loading your cards…</p>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-xl bg-red-50 p-4 text-center text-red-700"
        >
          Could not load your cards.{" "}
          <button onClick={() => mutate()} className="font-semibold underline">
            Try again
          </button>
        </div>
      )}

      {!isLoading && !error && cards?.length === 0 && (
        <p className="text-center text-slate-500">
          {known || topic
            ? "No cards match this filter."
            : 'No cards yet. Click "Create card" to add your first one.'}
        </p>
      )}

      {!error && cards && cards.length > 0 && (
        <ul className="space-y-3">
          {cards.map((card) => (
            <CardItem key={card.id} card={card} />
          ))}
        </ul>
      )}
    </div>
  );
}
