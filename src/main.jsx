import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { Provider } from "react-redux";
import Store from "./store/Store.jsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

let queryClient = new QueryClient();
createRoot(document.getElementById("root")).render(
  <Provider store={Store}>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </Provider>
);
