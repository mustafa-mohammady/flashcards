import { useState } from "react";
import { mutate } from "swr";
import { deleteCard, updateCard } from "../api/cards";
import type { Card, CardInput } from "../types";
import { CardForm } from "./CardForm";

export function CardItem({ card }: { card: Card }) {
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState("");

  // Save new text (from the edit form), keep "known" as it is
  async function handleEdit(input: CardInput) {
    await updateCard(card.id, { ...input, known: card.known });
    setIsEditing(false);
    mutate("/api/cards");
  }

  // The checkbox: send the current text together with the new "known"
  async function handleToggleKnown() {
    setError("");
    try {
      await updateCard(card.id, {
        question: card.question,
        answer: card.answer,
        topic: card.topic,
        known: !card.known,
      });
      mutate("/api/cards");
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function handleDelete() {
    if (!window.confirm("Delete this card?")) return;
    setError("");
    try {
      await deleteCard(card.id);
      mutate("/api/cards");
    } catch (err) {
      setError((err as Error).message);
    }
  }

  if (isEditing) {
    return (
      <li>
        <CardForm
          title="Edit card"
          submitLabel="Save"
          initialValues={{
            question: card.question,
            answer: card.answer,
            topic: card.topic,
          }}
          onSubmit={handleEdit}
          onCancel={() => setIsEditing(false)}
        />
      </li>
    );
  }

  return (
    <li
      className={`rounded-xl bg-white p-4 shadow-sm ${card.known ? "opacity-60" : ""}`}
    >
      {card.topic && (
        <span className="mb-2 inline-block rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700">
          {card.topic}
        </span>
      )}
      {/* Front of the card */}
      <p className="font-semibold text-slate-900">{card.question}</p>
      {/* Back of the card */}
      <p className="mt-1 text-slate-600">{card.answer}</p>

      <div className="mt-3 flex items-center gap-4 text-sm">
        <label className="flex items-center gap-2 text-slate-700">
          <input
            type="checkbox"
            checked={card.known}
            onChange={handleToggleKnown}
          />
          Known
        </label>
        <button
          onClick={() => setIsEditing(true)}
          className="text-indigo-600 hover:underline"
        >
          Edit
        </button>
        <button onClick={handleDelete} className="text-red-600 hover:underline">
          Delete
        </button>
      </div>

      {error && (
        <p role="alert" className="mt-2 text-sm text-red-600">
          {error}
        </p>
      )}
    </li>
  );
}
