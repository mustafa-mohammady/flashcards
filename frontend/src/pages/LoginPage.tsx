import { Navigate } from "react-router";
import { authClient } from "../lib/authClient";
import { GitHubIcon } from "../components/GitHubIcon";

export function LoginPage() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending)
    return <p className="p-8 text-center text-slate-500">Loading…</p>;

  // Already logged in? Go to the home page.
  if (session) return <Navigate to="/" />;

  function handleLogin() {
    // Sends the user to GitHub, and back to our home page afterwards
    authClient.signIn.social({ provider: "github", callbackURL: "/" });
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-sky-100 px-4">
      <section className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-xl">
        <h1 className="text-3xl font-bold text-slate-900">Flashcards</h1>
        <p className="mt-2 mb-8 text-sm text-slate-500">
          Create cards, practice, track what you know.
        </p>

        <button
          type="button"
          onClick={handleLogin}
          className="flex w-full items-center justify-center gap-3 rounded-lg bg-slate-900 py-3 text-sm font-semibold text-white hover:bg-slate-800"
        >
          <GitHubIcon />
          Log in with GitHub
        </button>
      </section>
    </main>
  );
}
