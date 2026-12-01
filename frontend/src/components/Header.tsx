import { NavLink } from "react-router";
import { authClient } from "../lib/authClient";

// Link style: the page you are on is highlighted
function linkClass({ isActive }: { isActive: boolean }) {
  return `rounded-md px-3 py-1.5 text-sm font-medium ${
    isActive
      ? "bg-indigo-50 text-indigo-700"
      : "text-slate-600 hover:bg-slate-100"
  }`;
}

export function Header() {
  const { data: session } = authClient.useSession();

  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-3">
      <div className="flex items-center gap-6">
        <span className="text-lg font-bold">Flashcards</span>
        <nav className="flex gap-1">
          <NavLink to="/" end className={linkClass}>
            Cards
          </NavLink>
          <NavLink to="/practice" className={linkClass}>
            Practice
          </NavLink>
        </nav>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-sm text-slate-700">Hi, {session?.user.name}</span>
        <button
          onClick={() => authClient.signOut()}
          className="rounded-md border border-slate-300 px-3 py-1.5 text-sm hover:bg-slate-100"
        >
          Log out
        </button>
      </div>
    </header>
  );
}
