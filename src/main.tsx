// src/main.tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

// Single global stylesheet import for the whole app — Bootstrap's own CSS.
// No other .css files are used anywhere in this project.
import "bootstrap/dist/css/bootstrap.min.css";

import App from "./App";

createRoot(document.getElementById("root") as HTMLElement).render(
  <StrictMode>
    <App />
  </StrictMode>
);