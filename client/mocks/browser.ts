import { createHandlers } from "./handlers";

// Initialize the MSW worker at runtime by dynamically importing 'msw'.
export async function initWorker() {
  try {
    const { http } = await import("msw");
    const { setupWorker } = await import("msw/browser");

    if (!setupWorker || !http) {
      const { error } = await import("../lib/logger");
      error("MSW setupWorker/http not found on imported module");
      throw new Error("Failed to initialize MSW: setupWorker/http not found");
    }

    const handlers = createHandlers(http);
    const worker = setupWorker(...handlers);

    return worker;
  } catch (err) {
    console.error("[MSW] Error during initialization:", err);
    throw err;
  }
}
