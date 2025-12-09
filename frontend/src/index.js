import React from "react";
import ReactDOM from "react-dom/client";
import "@/index.css";
import App from "@/App";

// Global safeguard to prevent ResizeObserver errors from breaking the app
const resizeObserverErr = /ResizeObserver loop completed with undelivered notifications/;

window.addEventListener('error', (event) => {
  if (resizeObserverErr.test(event.message)) {
    // Prevent React error overlay for this specific benign error
    event.stopImmediatePropagation();
    event.preventDefault();
  }
});

window.addEventListener('unhandledrejection', (event) => {
  if (event.reason && resizeObserverErr.test(event.reason.message || '')) {
    event.stopImmediatePropagation();
    event.preventDefault();
  }
});

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
