import { useState } from "react";
import useSWR, { mutate } from "swr";
import { toast } from "sonner";
import { Link } from "react-router";
import { fetchCards, updateCard } from "../api/cards";
import { Header } from "../components/Header";
import type { Card } from "../types";

export function PracticePage() {
  // The same data as the card list, no new API route
  const { data: cards, error, isLoading } = useSWR("/api/cards", fetchCards);

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="mx-auto max-w-xl p-6">
        <h1 className="mb-6 text-2xl font-bold text-slate-900">Practice</h1>

        {isLoading && (
          <p className="text-center text-slate-500">Loading your cards…</p>
        )}
        {error && (
          <p className="text-center text-red-600">Could not load your cards.</p>
        )}

        {/* Only the cards you do not know yet */}
        {cards && (
          <PracticeSession cards={cards.filter((card) => !card.known)} />
        )}
      </main>
    </div>
  );
}

// Goes through the cards one by one.
// The list is saved once at the start, so marking a card does not change the order.
function PracticeSession({ cards }: { cards: Card[] }) {
  const [practiceCards] = useState(cards);
  const [index, setIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  if (practiceCards.length === 0) {
    return (
      <div className="rounded-xl bg-white p-8 text-center shadow-sm">
        <p className="text-lg font-semibold text-slate-900">
          Nothing to practice 🎉
        </p>
        <p className="mt-1 text-slate-500">
          You know all your cards, or you have no cards yet.
        </p>
        <Link
          to="/"
          className="mt-4 inline-block font-semibold text-indigo-600"
        >
          Go to my cards
        </Link>
      </div>
    );
  }

  if (index >= practiceCards.length) {
    return (
      <div className="rounded-xl bg-white p-8 text-center shadow-sm">
        <p className="text-lg font-semibold text-slate-900">Done! 🎉</p>
        <p className="mt-1 text-slate-500">
          You practiced {practiceCards.length} cards.
        </p>
        <Link
          to="/"
          className="mt-4 inline-block font-semibold text-indigo-600"
        >
          Go to my cards
        </Link>
      </div>
    );
  }

  const card = practiceCards[index];

  // Save known / not known, then show the next card
  async function handleMark(known: boolean) {
    try {
      await updateCard(card.id, {
        question: card.question,
        answer: card.answer,
        topic: card.topic,
        known,
      });
      mutate("/api/cards");
      setShowAnswer(false);
      setIndex(index + 1);
    } catch (err) {
      toast.error((err as Error).message);
    }
  }

  return (
    <div>
      <p className="mb-2 text-sm text-slate-500">
        Card {index + 1} of {practiceCards.length}
      </p>

      <div className="rounded-xl bg-white p-8 text-center shadow-sm">
        {card.topic && (
          <span className="mb-3 inline-block rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700">
            {card.topic}
          </span>
        )}
        {/* Front: the question */}
        <p className="text-xl font-semibold text-slate-900">{card.question}</p>

        {showAnswer ? (
          // Back: the answer
          <p className="mt-6 border-t border-slate-100 pt-6 text-lg text-slate-700">
            {card.answer}
          </p>
        ) : (
          <button
            onClick={() => setShowAnswer(true)}
            className="mt-6 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium hover:bg-slate-100"
          >
            Show answer
          </button>
        )}
      </div>

      {showAnswer && (
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button
            onClick={() => handleMark(false)}
            className="rounded-lg border border-slate-300 bg-white py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            Not known yet
          </button>
          <button
            onClick={() => handleMark(true)}
            className="rounded-lg bg-emerald-600 py-3 text-sm font-semibold text-white hover:bg-emerald-500"
          >
            Known
          </button>
        </div>
      )}
    </div>
  );
}
