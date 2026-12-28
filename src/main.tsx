import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { App } from "./App";
import { ErrorScreen } from "./components/error-screen";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ErrorScreen>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ErrorScreen>
  </StrictMode>,
);
