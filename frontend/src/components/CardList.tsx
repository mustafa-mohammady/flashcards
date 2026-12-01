import useSWR from "swr";
import { fetchCards } from "../api/cards";
import { CardItem } from "./CardItem";

export function CardList() {
  const {
    data: cards,
    error,
    isLoading,
    mutate,
  } = useSWR("/api/cards", fetchCards);

  if (isLoading) {
    return <p className="text-center text-slate-500">Loading your cards…</p>;
  }

  if (error) {
    return (
      <div
        role="alert"
        className="rounded-xl bg-red-50 p-4 text-center text-red-700"
      >
        Could not load your cards.{" "}
        <button onClick={() => mutate()} className="font-semibold underline">
          Try again
        </button>
      </div>
    );
  }

  if (!cards || cards.length === 0) {
    return (
      <p className="text-center text-slate-500">
        No cards yet. Click "Create card" to add your first one.
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {cards.map((card) => (
        <CardItem key={card.id} card={card} />
      ))}
    </ul>
  );
}
