import { Navigate, Route, Routes } from "react-router";
import { authClient } from "./lib/authClient";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { HomePage } from "./pages/HomePage";
import { LoginPage } from "./pages/LoginPage";
import { PracticePage } from "./pages/PracticePage";

function App() {
  const { error } = authClient.useSession();

  // The backend cannot be reached: say so, instead of showing the login button
  if (error) {
    return (
      <p role="alert" className="p-8 text-center text-red-600">
        Can't reach the server. Is the backend running?
      </p>
    );
  }

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/practice" element={<PracticePage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default App;
