import { authClient } from "../lib/authClient";

export function HomePage() {
  const { data: session } = authClient.useSession();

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

      <main className="py-16 text-center text-slate-500">
        Your cards will appear here.
      </main>
    </div>
  );
}
