import { Navigate, Outlet } from "react-router";
import { authClient } from "../lib/authClient";

export function ProtectedRoute() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending)
    return <p className="p-8 text-center text-slate-500">Loading…</p>;
  if (!session) return <Navigate to="/login" />;

  return <Outlet />;
}
