import { useState } from "react";
import { mutate } from "swr";
import Swal from "sweetalert2";
import { deleteCard, updateCard } from "../api/cards";
import type { Card, CardInput } from "../types";
import { CardForm } from "./CardForm";
import { PencilIcon, TrashIcon } from "./Icons";
import { Modal } from "./Modal";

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
    // Ask first. Swal.fire waits until the user clicks a button.
    const result = await Swal.fire({
      title: "Delete this card?",
      text: "You can't undo this.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#dc2626", // red
    });
    if (!result.isConfirmed) return;

    setError("");
    try {
      await deleteCard(card.id);
      mutate("/api/cards");
    } catch (err) {
      setError((err as Error).message);
    }
  }

  return (
    <li className="rounded-xl bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        {/* Known cards are a bit faded */}
        <div className={card.known ? "opacity-50" : ""}>
          {card.topic && (
            <span className="mb-2 inline-block rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-medium text-indigo-700">
              {card.topic}
            </span>
          )}
          {/* Front of the card */}
          <p className="font-semibold text-slate-900">{card.question}</p>
          {/* Back of the card */}
          <p className="mt-1 text-slate-600">{card.answer}</p>
        </div>

        <div className="flex shrink-0 gap-1">
          <button
            onClick={() => setIsEditing(true)}
            aria-label="Edit card"
            title="Edit"
            className="rounded-md p-1.5 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600"
          >
            <PencilIcon />
          </button>
          <button
            onClick={handleDelete}
            aria-label="Delete card"
            title="Delete"
            className="rounded-md p-1.5 text-slate-500 hover:bg-red-50 hover:text-red-600"
          >
            <TrashIcon />
          </button>
        </div>
      </div>

      <label className="mt-3 flex w-fit items-center gap-2 text-sm text-slate-700">
        <input
          type="checkbox"
          checked={card.known}
          onChange={handleToggleKnown}
        />
        Known
      </label>

      {error && (
        <p role="alert" className="mt-2 text-sm text-red-600">
          {error}
        </p>
      )}

      {isEditing && (
        <Modal onClose={() => setIsEditing(false)}>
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
        </Modal>
      )}
    </li>
  );
}
