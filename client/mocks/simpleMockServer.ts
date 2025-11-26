import type { TestCase } from "@shared/api";
import {
  users,
  tokens,
  products,
  testCases,
  executions,
  bugs,
} from "./mockData";

function jsonResponse(body: any, status = 200) {
  return Promise.resolve(
    new Response(JSON.stringify(body), {
      status,
      headers: { "Content-Type": "application/json" },
    }),
  );
}

export function startSimpleMockServer() {
  // don't double-patch
  if ((window as any).__SIMPLE_MOCK_INSTALLED) return;
  (window as any).__SIMPLE_MOCK_INSTALLED = true;

  const originalFetch = window.fetch.bind(window);

  window.fetch = async (input: RequestInfo, init?: RequestInit) => {
    try {
      const url = typeof input === "string" ? input : input.url;
      const path = new URL(url, location.origin).pathname;
      const method = (init?.method || "GET").toUpperCase();

      // simple helpers
      if (path === "/api/auth/login" && method === "POST") {
        const body = init?.body ? JSON.parse(String(init.body)) : {};
        const { email, password } = body;
        const user = users.find(
          (u) => u.email === email && u.password === password,
        );
        if (!user) return jsonResponse({ error: "Invalid credentials" }, 401);
        return jsonResponse({
          user: { id: user.id, email: user.email, name: user.name },
          token: tokens[user.id],
        });
      }

      if (path === "/api/auth/signup" && method === "POST") {
        const body = init?.body ? JSON.parse(String(init.body)) : {};
        const { email, name, password } = body;
        if (!email || !password)
          return jsonResponse({ error: "Missing fields" }, 400);
        const exists = users.find((u) => u.email === email);
        if (exists) return jsonResponse({ error: "User exists" }, 409);
        const id = String(users.length + 1);
        const newUser = {
          id,
          email,
          name: name || "New User",
          password,
        } as any;
        users.push(newUser);
        tokens[id] = `mock-jwt-token-${id}`;
        return jsonResponse(
          { user: { id, email, name: newUser.name }, token: tokens[id] },
          201,
        );
      }

      if (path === "/api/user" && method === "GET") {
        const auth = init?.headers
          ? (init.headers as any)["Authorization"] ||
            (init.headers as any)["authorization"]
          : "";
        const headerAuth = auth || "";
        const token = headerAuth.replace("Bearer ", "");
        const userId = Object.keys(tokens).find((k) => tokens[k] === token);
        if (!userId) return jsonResponse({ error: "Unauthorized" }, 401);
        const user = users.find((u) => u.id === userId)!;
        return jsonResponse({
          user: { id: user.id, email: user.email, name: user.name },
        });
      }

      if (path === "/api/auth/verify" && method === "POST") {
        const body = init?.body ? JSON.parse(String(init.body)) : {};
        const { code } = body;
        if (!code || String(code).length !== 6)
          return jsonResponse({ error: "Invalid code" }, 400);
        if (String(code) !== "123456")
          return jsonResponse({ error: "Incorrect code" }, 401);
        return jsonResponse({ success: true });
      }

      if (path === "/api/auth/resend" && method === "POST") {
        return jsonResponse({ success: true });
      }

      // Products endpoints
      if (path === "/api/products" && method === "GET") {
        return jsonResponse({ products });
      }

      if (path.match(/^\/api\/products\/[^/]+$/) && method === "GET") {
        const id = path.split("/")[3];
        const product = products.find((p) => p.id === id);
        if (!product) return jsonResponse({ error: "Product not found" }, 404);
        return jsonResponse({ product });
      }

      if (path === "/api/products" && method === "POST") {
        const body = init?.body ? JSON.parse(String(init.body)) : {};
        const { name, description } = body;
        if (!name) return jsonResponse({ error: "Name is required" }, 400);
        const id = String(products.length + 1);
        const newProduct = {
          id,
          name,
          description: description || "",
          createdDate: new Date().toLocaleDateString(),
          features: 0,
          testCases: 0,
          bugs: 0,
          stats: {
            totalFeatures: 0,
            testCases: 0,
            executions: 0,
            openBugs: 0,
          },
        };
        products.push(newProduct);
        return jsonResponse({ product: newProduct }, 201);
      }

      if (
        path.match(/^\/api\/products\/[^/]+\/test-cases$/) &&
        method === "GET"
      ) {
        return jsonResponse({ testCases });
      }

      if (
        path.match(/^\/api\/products\/[^/]+\/executions$/) &&
        method === "GET"
      ) {
        return jsonResponse({ executions });
      }

      if (path.match(/^\/api\/products\/[^/]+\/bugs$/) && method === "GET") {
        return jsonResponse({ bugs });
      }

      if (
        path.match(/^\/api\/products\/[^/]+\/test-cases$/) &&
        method === "POST"
      ) {
        const body = init?.body ? JSON.parse(String(init.body)) : {};
        const { scenario, priority, feature } = body;
        if (!scenario)
          return jsonResponse({ error: "Scenario is required" }, 400);
        const id = `TC-${String(testCases.length + 1).padStart(3, "0")}`;
        const newTestCase: TestCase = {
          id,
          scenario,
          priority: (priority as "High" | "Medium" | "Low") || "Medium",
          feature: feature || "General",
          loggedBy: "Manual",
          created: new Date().toLocaleDateString(),
          description: "",
          testSteps: [],
          testData: {},
          expectedResult: "",
        };
        testCases.push(newTestCase);
        return jsonResponse({ testCase: newTestCase }, 201);
      }

      if (
        path.match(/^\/api\/products\/[^/]+\/executions$/) &&
        method === "POST"
      ) {
        const body = init?.body ? JSON.parse(String(init.body)) : {};
        const { name } = body;
        if (!name) return jsonResponse({ error: "Name is required" }, 400);
        const id = `exec-${String(executions.length + 1)}`;
        const newExecution = {
          id,
          name,
          total: testCases.length,
          passed: Math.floor(testCases.length * 0.8),
          failed: Math.floor(testCases.length * 0.1),
          pending: Math.ceil(testCases.length * 0.1),
          status: "completed",
          date: new Date().toLocaleString(),
        };
        executions.push(newExecution);
        return jsonResponse({ execution: newExecution }, 201);
      }

      if (path.match(/^\/api\/products\/[^/]+\/bugs$/) && method === "POST") {
        const body = init?.body ? JSON.parse(String(init.body)) : {};
        const { title, description, priority } = body;
        if (!title) return jsonResponse({ error: "Title is required" }, 400);
        const id = `BUG-${String(bugs.length + 1).padStart(3, "0")}`;
        const newBug = {
          id,
          title,
          description: description || "",
          priority: priority || "Medium",
          status: "open",
          createdBy: "Demo User",
          createdDate: new Date().toLocaleDateString(),
        };
        bugs.push(newBug);
        return jsonResponse({ bug: newBug }, 201);
      }

      // pass-through for anything else
      return originalFetch(input, init);
    } catch (err) {
      // on error, fallback to original fetch
      return (window as any).fetch.__originalFetch
        ? (window as any).fetch.__originalFetch(input, init)
        : Promise.reject(err);
    }
  };

  // keep reference to original if needed
  (window as any).fetch.__originalFetch = originalFetch;
}
