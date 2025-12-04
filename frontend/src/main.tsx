import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { AppWrapper } from "./components/common/PageMeta.tsx";

import { RealtimeProvider } from "./contexts/RealtimeContext.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AppWrapper>
      <RealtimeProvider>
        <App />
      </RealtimeProvider>
    </AppWrapper>
  </StrictMode>
);
