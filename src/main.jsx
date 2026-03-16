import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { AccountProvider } from "./store/AccountContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>

    <AccountProvider>
      <App />
    </AccountProvider>
    </BrowserRouter>
  </StrictMode>,
);
