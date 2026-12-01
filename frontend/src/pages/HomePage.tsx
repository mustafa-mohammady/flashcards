import useSWR from "swr";
import { authClient } from "../lib/authClient";
import { createCard, fetchCards } from "../api/cards";
import { CardForm } from "../components/CardForm";
import type { CardInput } from "../types";

export function HomePage() {
  const { data: session } = authClient.useSession();
  const { data: cards, mutate } = useSWR("/api/cards", fetchCards);

  async function handleAdd(input: CardInput) {
    await createCard(input);
    mutate(); // load the list again, so the new card appears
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
        <CardForm onSubmit={handleAdd} />

        <ul className="space-y-3">
          {cards?.map((card) => (
            <li key={card.id} className="rounded-xl bg-white p-4 shadow-sm">
              <p className="font-semibold text-slate-900">{card.question}</p>
              <p className="mt-1 text-slate-600">{card.answer}</p>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
