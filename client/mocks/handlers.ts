import type { TestCase } from "@shared/api";
import {
  users,
  tokens,
  products,
  testCases,
  executions,
  bugs,
} from "./mockData";

// Export a factory so we avoid importing 'msw' at module-evaluation time.
// The consumer will call `createHandlers(http)` with the `http` object
// obtained from a runtime import of 'msw'. This avoids bundler export issues.
export function createHandlers(http: any) {
  return [
    // Login
    http.post("/api/auth/login", async ({ request }: any) => {
      try {
        const body = await request.json().catch(() => ({}));
        const { email, password } = body || {};
        const user = users.find(
          (u) => u.email === email && u.password === password,
        );
        if (!user) {
          return new Response(
            JSON.stringify({ error: "Invalid credentials" }),
            { status: 401, headers: { "Content-Type": "application/json" } },
          );
        }
        return new Response(
          JSON.stringify({
            user: { id: user.id, email: user.email, name: user.name },
            token: tokens[user.id],
          }),
          { status: 200, headers: { "Content-Type": "application/json" } },
        );
      } catch (err) {
        return new Response(JSON.stringify({ error: "Bad request" }), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        });
      }
    }),

    // Signup
    http.post("/api/auth/signup", async ({ request }: any) => {
      try {
        const body = await request.json().catch(() => ({}));
        const { email, name, password } = body || {};
        if (!email || !password) {
          return new Response(JSON.stringify({ error: "Missing fields" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });
        }
        const exists = users.find((u) => u.email === email);
        if (exists)
          return new Response(JSON.stringify({ error: "User exists" }), {
            status: 409,
            headers: { "Content-Type": "application/json" },
          });
        const id = String(users.length + 1);
        const newUser = { id, email, name: name || "New User", password };
        users.push(newUser);
        tokens[id] = `mock-jwt-token-${id}`;
        return new Response(
          JSON.stringify({
            user: { id, email, name: newUser.name },
            token: tokens[id],
          }),
          { status: 201, headers: { "Content-Type": "application/json" } },
        );
      } catch (err) {
        return new Response(JSON.stringify({ error: "Bad request" }), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        });
      }
    }),

    // Current user
    http.get("/api/user", ({ request }: any) => {
      const auth = request.headers.get("authorization") || "";
      const token = auth.replace("Bearer ", "");
      const userId = Object.keys(tokens).find((k) => tokens[k] === token);
      if (!userId)
        return new Response(JSON.stringify({ error: "Unauthorized" }), {
          status: 401,
          headers: { "Content-Type": "application/json" },
        });
      const user = users.find((u) => u.id === userId);
      return new Response(
        JSON.stringify({
          user: { id: user!.id, email: user!.email, name: user!.name },
        }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      );
    }),

    // Verify code
    http.post("/api/auth/verify", async ({ request }: any) => {
      try {
        const body = await request.json().catch(() => ({}));
        const { code } = body || {};
        if (!code || code.length !== 6) {
          return new Response(JSON.stringify({ error: "Invalid code" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });
        }
        if (code !== "123456")
          return new Response(JSON.stringify({ error: "Incorrect code" }), {
            status: 401,
            headers: { "Content-Type": "application/json" },
          });
        return new Response(JSON.stringify({ success: true }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      } catch (err) {
        return new Response(JSON.stringify({ error: "Bad request" }), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        });
      }
    }),

    // Resend code
    http.post("/api/auth/resend", async ({ request }: any) => {
      try {
        await request.json().catch(() => ({}));
        return new Response(JSON.stringify({ success: true }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      } catch (err) {
        return new Response(JSON.stringify({ success: true }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
    }),

    // Get all products
    http.get("/api/products", () => {
      return new Response(JSON.stringify({ products }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }),

    // Get single product
    http.get("/api/products/:id", ({ params }: any) => {
      const { id } = params;
      const product = products.find((p) => p.id === id);
      if (!product)
        return new Response(JSON.stringify({ error: "Product not found" }), {
          status: 404,
          headers: { "Content-Type": "application/json" },
        });
      return new Response(JSON.stringify({ product }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }),

    // Create product
    http.post("/api/products", async ({ request }: any) => {
      try {
        const body = await request.json().catch(() => ({}));
        const { name, description } = body || {};
        if (!name)
          return new Response(JSON.stringify({ error: "Name is required" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });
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
        return new Response(JSON.stringify({ product: newProduct }), {
          status: 201,
          headers: { "Content-Type": "application/json" },
        });
      } catch (err) {
        return new Response(JSON.stringify({ error: "Bad request" }), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        });
      }
    }),

    // Get all test cases for a product
    http.get("/api/products/:id/test-cases", () => {
      return new Response(JSON.stringify({ testCases }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }),

    // Get all executions for a product
    http.get("/api/products/:id/executions", () => {
      return new Response(JSON.stringify({ executions }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }),

    // Get all bugs for a product
    http.get("/api/products/:id/bugs", () => {
      return new Response(JSON.stringify({ bugs }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }),

    // Create test case
    http.post("/api/products/:id/test-cases", async ({ request }: any) => {
      try {
        const body = await request.json().catch(() => ({}));
        const { scenario, priority, feature } = body || {};
        if (!scenario)
          return new Response(
            JSON.stringify({ error: "Scenario is required" }),
            { status: 400, headers: { "Content-Type": "application/json" } },
          );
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
        return new Response(JSON.stringify({ testCase: newTestCase }), {
          status: 201,
          headers: { "Content-Type": "application/json" },
        });
      } catch (err) {
        return new Response(JSON.stringify({ error: "Bad request" }), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        });
      }
    }),

    // Create execution
    http.post("/api/products/:id/executions", async ({ request }: any) => {
      try {
        const body = await request.json().catch(() => ({}));
        const { name } = body || {};
        if (!name)
          return new Response(JSON.stringify({ error: "Name is required" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });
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
        return new Response(JSON.stringify({ execution: newExecution }), {
          status: 201,
          headers: { "Content-Type": "application/json" },
        });
      } catch (err) {
        return new Response(JSON.stringify({ error: "Bad request" }), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        });
      }
    }),

    // Log bug
    http.post("/api/products/:id/bugs", async ({ request }: any) => {
      try {
        const body = await request.json().catch(() => ({}));
        const { title, description, priority } = body || {};
        if (!title)
          return new Response(JSON.stringify({ error: "Title is required" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });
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
        return new Response(JSON.stringify({ bug: newBug }), {
          status: 201,
          headers: { "Content-Type": "application/json" },
        });
      } catch (err) {
        return new Response(JSON.stringify({ error: "Bad request" }), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        });
      }
    }),
  ];
}
