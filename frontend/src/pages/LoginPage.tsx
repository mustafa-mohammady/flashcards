import { Navigate, useSearchParams } from "react-router";
import { authClient } from "../lib/authClient";
import { GitHubIcon } from "../components/GitHubIcon";

export function LoginPage() {
  const { data: session, isPending } = authClient.useSession();
  // /login?expired=1 means: the session ended while the page was open
  const [searchParams] = useSearchParams();
  const sessionExpired = searchParams.get("expired") === "1";

  if (isPending)
    return <p className="p-8 text-center text-slate-500">Loading…</p>;

  // Already logged in? Go to the home page.
  if (session) return <Navigate to="/" />;

  function handleLogin() {
    authClient.signIn.social({ provider: "github", callbackURL: "/" });
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-sky-100 px-4">
      <section className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-xl">
        <h1 className="text-3xl font-bold text-slate-900">Flashcards</h1>
        <p className="mt-2 mb-8 text-sm text-slate-500">
          Create cards, practice, track what you know.
        </p>

        {sessionExpired && (
          <p
            role="alert"
            className="mb-6 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-800"
          >
            Your session has ended. Please log in again.
          </p>
        )}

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
