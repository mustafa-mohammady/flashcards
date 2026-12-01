import { useState } from "react";
import { mutate } from "swr";
import { toast } from "sonner";
import { deleteCard, updateCard } from "../api/cards";
import type { Card, CardInput } from "../types";
import { CardForm } from "./CardForm";
import { PencilIcon, TrashIcon } from "./Icons";
import { Modal } from "./Modal";

export function CardItem({ card }: { card: Card }) {
  const [isEditing, setIsEditing] = useState(false);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);

  // Save new text (from the edit form), keep "known" as it is
  async function handleEdit(input: CardInput) {
    await updateCard(card.id, { ...input, known: card.known });
    setIsEditing(false);
    mutate("/api/cards");
    toast.success("Card saved");
  }

  // The checkbox: send the current text together with the new "known"
  async function handleToggleKnown() {
    try {
      await updateCard(card.id, {
        question: card.question,
        answer: card.answer,
        topic: card.topic,
        known: !card.known,
      });
      mutate("/api/cards");
    } catch (err) {
      toast.error((err as Error).message);
      mutate("/api/cards"); // reload, e.g. if the card was deleted somewhere else
    }
  }

  // Runs when the user clicks "Delete" in the confirmation modal
  async function handleDelete() {
    setIsConfirmingDelete(false);
    try {
      await deleteCard(card.id);
      mutate("/api/cards");
      toast.success("Card deleted");
    } catch (err) {
      toast.error((err as Error).message);
      mutate("/api/cards"); // reload, e.g. if the card was deleted somewhere else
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
            onClick={() => setIsConfirmingDelete(true)}
            aria-label="Delete card"
            title="Delete"
            className="rounded-md p-1.5 text-slate-500 hover:bg-red-50 hover:text-red-600"
          >
            <TrashIcon />
          </button>
        </div>
      </div>

      {/* Still a real checkbox, styled as a pill that turns green when known */}
      <label
        className={`mt-3 inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1 text-sm font-medium transition ${
          card.known
            ? "border-emerald-200 bg-emerald-50 text-emerald-700"
            : "border-slate-200 text-slate-600 hover:bg-slate-50"
        }`}
      >
        <input
          type="checkbox"
          checked={card.known}
          onChange={handleToggleKnown}
          className="size-4 cursor-pointer accent-emerald-600"
        />
        Known
      </label>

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

      {isConfirmingDelete && (
        <Modal onClose={() => setIsConfirmingDelete(false)}>
          <div className="rounded-xl bg-white p-6 shadow-lg">
            <h2 className="text-lg font-semibold text-slate-900">
              Delete this card?
            </h2>
            <p className="mt-1 text-sm text-slate-500">You can't undo this.</p>
            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => setIsConfirmingDelete(false)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-500"
              >
                Delete
              </button>
            </div>
          </div>
        </Modal>
      )}
    </li>
  );
}
