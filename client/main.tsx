import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./global.css";
import { info, warn } from "./lib/logger";

async function start() {
  // Enable mocks when VITE_USE_MOCKS is set to 'true'
  const useMocks = import.meta.env.VITE_USE_MOCKS === "true";

  console.log("[App] Starting application, useMocks:", useMocks);

  if (useMocks) {
    try {
      // dynamically import and initialize the MSW worker at runtime
      const { initWorker } = await import("./mocks/browser");
      const worker = await initWorker();
      await worker.start();
      info("MSW mock worker started");
      console.log("[App] MSW mock worker successfully started");
    } catch (err) {
      console.error("[App] MSW failed to initialize", err);
      warn("MSW failed to initialize, falling back to simple mock server", err);
      try {
        const { startSimpleMockServer } = await import(
          "./mocks/simpleMockServer"
        );
        startSimpleMockServer();
        info("Simple mock server started");
        console.log("[App] Simple mock server started successfully");
      } catch (fallbackErr) {
        console.error(
          "[App] Simple mock server also failed to start",
          fallbackErr,
        );
        warn("Simple mock server failed to start", fallbackErr);
      }
    }
  }

  try {
    const root = document.getElementById("root");
    if (!root) {
      throw new Error("Root element not found in DOM");
    }
    ReactDOM.createRoot(root).render(
      <React.StrictMode>
        <App />
      </React.StrictMode>,
    );
    console.log("[App] React app successfully mounted");
  } catch (err) {
    console.error("[App] Failed to mount React app", err);
    document.body.innerHTML = `<div style="color: red; padding: 20px;">Error starting application: ${err}</div>`;
  }
}

start();
