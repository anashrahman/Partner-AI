import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";

import "./index.css";
import router from "./router";

import { BusinessProvider } from "./context/BusinessContext";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BusinessProvider>
      <RouterProvider router={router} />
    </BusinessProvider>
  </StrictMode>
);