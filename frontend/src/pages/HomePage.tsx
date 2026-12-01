import { useState } from "react";
import { mutate } from "swr";
import { toast } from "sonner";
import { createCard } from "../api/cards";
import { CardForm } from "../components/CardForm";
import { CardList } from "../components/CardList";
import { Header } from "../components/Header";
import { Modal } from "../components/Modal";
import type { CardInput } from "../types";

export function HomePage() {
  const [isCreating, setIsCreating] = useState(false);

  async function handleCreate(input: CardInput) {
    await createCard(input);
    setIsCreating(false); // close the modal
    mutate("/api/cards"); // load the list again, so the new card appears
    toast.success("Card created");
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="mx-auto max-w-2xl space-y-6 p-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-900">My cards</h1>
          <button
            onClick={() => setIsCreating(true)}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            + Create card
          </button>
        </div>

        <CardList />
      </main>

      {isCreating && (
        <Modal onClose={() => setIsCreating(false)}>
          <CardForm
            title="Create a card"
            submitLabel="Create card"
            onSubmit={handleCreate}
            onCancel={() => setIsCreating(false)}
          />
        </Modal>
      )}
    </div>
  );
}
