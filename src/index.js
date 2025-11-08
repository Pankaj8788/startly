import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import 'leaflet/dist/leaflet.css';
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TranslationProvider } from "./components/TranslationContext";

// Import and execute DevTools blocker
import disableDevTools from "./utils/disableDevTools";

// Disable DevTools in production
disableDevTools();

const root = ReactDOM.createRoot(document.getElementById("root"));
const queryClient = new QueryClient();

root.render(
  <React.StrictMode>
    <TranslationProvider>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </TranslationProvider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app
reportWebVitals();