import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { Toaster } from "sonner";
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
      {/* Shows the toast messages (toast.success / toast.error) */}
      <Toaster position="top-right" richColors />
    </BrowserRouter>
  </StrictMode>,
);
