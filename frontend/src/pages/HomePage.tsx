import { mutate } from "swr";
import { authClient } from "../lib/authClient";
import { createCard } from "../api/cards";
import { CardForm } from "../components/CardForm";
import { CardList } from "../components/CardList";
import type { CardInput } from "../types";
import { showSuccess } from "../lib/toast";

export function HomePage() {
  const { data: session } = authClient.useSession();

  async function handleAdd(input: CardInput) {
    await createCard(input);
    mutate("/api/cards"); // load the list again, so the new card appears
    showSuccess("Card added");
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-3">
        <span className="text-lg font-bold">Flashcards</span>
        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-700">
            Hi, {session?.user.name}
          </span>
          <button
            onClick={() => authClient.signOut()}
            className="rounded-md border border-slate-300 px-3 py-1.5 text-sm hover:bg-slate-100"
          >
            Log out
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-2xl space-y-6 p-6">
        <CardForm
          title="Add a card"
          submitLabel="Add card"
          onSubmit={handleAdd}
        />
        <CardList />
      </main>
    </div>
  );
}
