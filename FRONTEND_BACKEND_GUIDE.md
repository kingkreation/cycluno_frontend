# Frontend-Backend Collaboration Guide for Cycluno

A step-by-step guide for frontend developers collaborating with a backend team to build Cycluno.

---

## 1. Understanding the Frontend-Backend Relationship

### What is a Backend?

The backend is the server that:

- Stores data in a database
- Handles business logic
- Processes requests from the frontend
- Sends responses back to the frontend

### What Does the Frontend Do?

The frontend (your job):

- Shows the UI to users
- Collects user input
- Sends data to the backend
- Displays data received from the backend

### How They Communicate

Frontend and backend communicate via **APIs** (Application Programming Interfaces) using HTTP requests:

- `GET` - Retrieve data
- `POST` - Create new data
- `PUT/PATCH` - Update existing data
- `DELETE` - Remove data

---

## 2. API Contracts: The Bridge Between Frontend and Backend

An **API Contract** is an agreement between you (frontend) and the backend developer about:

- What endpoint (URL) exists
- What data to send (request body)
- What data comes back (response)
- What errors can happen

### Example API Contract

```json
{
  "endpoint": "POST /api/auth/signup",
  "description": "Register a new user",
  "request": {
    "email": "string (required)",
    "password": "string (required)",
    "companyName": "string (required)",
    "jobTitle": "string (required)",
    "teamSize": "number (required)"
  },
  "response_success": {
    "status": 201,
    "data": {
      "userId": "string",
      "email": "string",
      "companyName": "string",
      "token": "string (for authentication)"
    }
  },
  "response_error": {
    "status": 400,
    "error": "Email already exists"
  }
}
```

---

## 3. Step-by-Step: Setting Up Collaboration

### Step 1: Create an API Contract Document

**What to do:**

1. Before any coding starts, sit with your backend developer
2. List all features from the PRD that need backend support
3. For each feature, define:
   - What endpoints are needed
   - What data goes in (request)
   - What data comes back (response)
   - What can go wrong (errors)

**Example conversation:**

```
Frontend: "I need an endpoint to create a product"
Backend: "Sure, POST /api/products"
Frontend: "What do I send?"
Backend: "productName, description, industry, platform"
Frontend: "What do I get back?"
Backend: "The created product with an ID"
Frontend: "What if something fails?"
Backend: "You'll get a 400 error with a message"
```

**Document format:** Create a file like `API_CONTRACTS.md` to store this.

### Step 2: Understand Authentication Tokens

Most backends use **JWT tokens** (JSON Web Tokens) for security.

**How it works:**

1. User signs up/logs in
2. Backend sends back a token
3. You store this token in the frontend (usually in browser storage)
4. For every request after that, you send the token
5. Backend verifies the token and processes the request

**Example:**

```javascript
// After login, store the token
localStorage.setItem("authToken", response.data.token);

// For future requests, include the token
fetch("/api/products", {
  headers: {
    Authorization: `Bearer ${localStorage.getItem("authToken")}`,
  },
});
```

### Step 3: Set Up Mock Data (While Backend Develops)

While the backend is building, use **mock data** to test your UI.

**What to do:**

1. Create fake API responses in your code
2. Test your frontend with this fake data
3. Later, swap it with real backend calls

**Example (client/mocks/handlers.ts already exists in your project):**

```javascript
// Mock data for products
const mockProducts = [
  {
    id: "1",
    name: "Product A",
    description: "A test product",
    features: ["Feature 1", "Feature 2"],
  },
];

// Return mock data instead of real API
export function getProducts() {
  return Promise.resolve(mockProducts);
}
```

---

## 4. API Integration Workflow

### Phase 1: Design (You & Backend Together)

**Timeline: Before coding**

1. List all endpoints needed (from PRD)
2. Define request/response structure
3. Document in `API_CONTRACTS.md`
4. Backend dev builds API; you update UI structure

### Phase 2: Mock Development (You - Frontend)

**Timeline: While backend codes**

1. Use mock data to test your UI
2. Test form validations
3. Build the UI layout

### Phase 3: Integration (You - Frontend)

**Timeline: When backend endpoints are ready**

1. Replace mock calls with real API calls
2. Test end-to-end with actual backend
3. Handle real errors and edge cases

### Phase 4: Testing & Debugging (You & Backend Together)

**Timeline: Throughout**

1. Test each feature together
2. Fix bugs on both sides
3. Ensure error handling works

---

## 5. Common API Endpoints You'll Need (From PRD)

### Authentication

```
POST   /api/auth/signup              (create account)
POST   /api/auth/verify-email        (verify email)
POST   /api/auth/login               (login)
POST   /api/auth/logout              (logout)
POST   /api/auth/forgot-password     (reset password)
```

### Products

```
GET    /api/products                 (list all products)
POST   /api/products                 (create product)
GET    /api/products/:id             (get single product)
PUT    /api/products/:id             (update product)
DELETE /api/products/:id             (delete product)
```

### Test Cases

```
GET    /api/products/:id/test-cases  (list test cases for product)
POST   /api/products/:id/test-cases  (create/generate test cases)
GET    /api/test-cases/:id           (get single test case)
PUT    /api/test-cases/:id           (update test case)
DELETE /api/test-cases/:id           (delete test case)
```

### Execution

```
POST   /api/executions               (start test execution)
GET    /api/executions/:id           (get execution details)
PUT    /api/executions/:id           (update execution result)
```

### Bugs (Bugbed)

```
GET    /api/bugs                     (list all bugs)
POST   /api/bugs                     (create bug)
GET    /api/bugs/:id                 (get bug details)
PUT    /api/bugs/:id                 (update bug)
DELETE /api/bugs/:id                 (delete bug)
```

### Reports

```
GET    /api/reports/:productId       (get product report metrics)
```

---

## 6. How to Make API Calls in React (Frontend Code)

### Using Fetch (Built-in)

```javascript
// GET request
async function getProducts() {
  try {
    const response = await fetch("/api/products", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("authToken")}`,
      },
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error:", error);
  }
}

// POST request
async function createProduct(productData) {
  try {
    const response = await fetch("/api/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("authToken")}`,
      },
      body: JSON.stringify(productData),
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error:", error);
  }
}
```

### Using a Helper Function (Recommended)

Create `client/lib/api.ts`:

```typescript
const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:3000/api";

export async function apiCall(
  endpoint: string,
  method: string = "GET",
  body?: any,
) {
  const token = localStorage.getItem("authToken");
  const headers: any = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`);
  }

  return response.json();
}

// Usage:
// const products = await apiCall('/products', 'GET');
// const newProduct = await apiCall('/products', 'POST', productData);
```

---

## 7. Error Handling

Always handle errors gracefully:

```javascript
async function createProduct(data) {
  try {
    const result = await apiCall("/products", "POST", data);
    console.log("Success:", result);
    return result;
  } catch (error) {
    if (error.message.includes("401")) {
      // User not authenticated
      redirectToLogin();
    } else if (error.message.includes("409")) {
      // Product name already exists
      showError("Product name already taken");
    } else {
      showError("Something went wrong");
    }
  }
}
```

---

## 8. Environment Variables

**What:** Configuration that changes between development and production.

**Example (.env file):**

```
REACT_APP_API_URL=http://localhost:3000/api
REACT_APP_API_URL_PROD=https://api.cycluno.com
```

**How to use in code:**

```javascript
const API_URL = process.env.REACT_APP_API_URL;
```

---

## 9. Testing Before Backend Is Ready

Use mock data to test your UI:

```javascript
// client/lib/mockApi.ts
export async function getProducts() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { id: "1", name: "Product 1", features: 5 },
        { id: "2", name: "Product 2", features: 3 },
      ]);
    }, 500); // Simulate network delay
  });
}

// In your component:
// import { getProducts } from './mockApi';
// const products = await getProducts();
```

---

## 10. Communication Checklist

### Before Backend Development Starts

- [ ] List all endpoints needed
- [ ] Define request/response structure
- [ ] Create `API_CONTRACTS.md`
- [ ] Discuss error handling strategy

### During Backend Development

- [ ] Create mock data to test UI
- [ ] Build frontend pages
- [ ] Test with fake data
- [ ] Update API contract if needed

### When Backend Is Ready

- [ ] Test endpoints with Postman/Insomnia (tool to test APIs)
- [ ] Replace mock calls with real API calls
- [ ] Test end-to-end (signup to dashboard)
- [ ] Fix bugs together

### Before Launch

- [ ] Test all features
- [ ] Test error scenarios
- [ ] Test on mobile and desktop
- [ ] Check performance

---

## 11. Tools for Testing APIs

### Postman

Free tool to test API endpoints before integrating with frontend.

**Steps:**

1. Download Postman
2. Create a new request
3. Set method (POST, GET, etc.)
4. Enter endpoint URL
5. Add request body (if needed)
6. Send and check response

This lets the backend developer test their API, and you can verify it works before writing frontend code.

### Browser DevTools Network Tab

See all API calls your frontend makes:

1. Open Chrome DevTools (F12)
2. Go to Network tab
3. Make a request in your app
4. Click the request to see details

---

## 12. Cycluno-Specific Setup

### For Signup & Login

1. Backend creates endpoints: `POST /api/auth/signup`, `POST /api/auth/login`
2. Backend returns token on success
3. You store token in localStorage
4. You use token for future authenticated requests

### For Product Creation

1. Backend creates endpoint: `POST /api/products`
2. You send form data (name, description, industry, platform, features/prdFile)
3. Backend saves product
4. Backend returns product ID
5. You redirect to test case design page

### For Test Case Generation

1. Backend gets product features from database
2. AI (LLM) generates test cases based on features
3. Backend saves test cases
4. You display test cases on frontend

### For Test Execution

1. You send test case ID and execution result (pass/fail/pending)
2. Backend saves execution record
3. If failed, backend AI generates bug description
4. You display pre-filled bug form

---

## 13. Development Schedule

**Week 1-2:**

- Define API contracts
- Frontend: Build signup/login pages (with mock)
- Backend: Set up database and authentication

**Week 3-4:**

- Frontend: Build dashboard (with mock products)
- Backend: Create products endpoints

**Week 5-6:**

- Frontend: Build product creation modal (with real API)
- Backend: Integrate PRD parsing, test case generation

**Week 7-8:**

- Frontend: Build test design page
- Backend: Create test case endpoints

**Week 9-10:**

- Frontend: Build execution page
- Backend: Create execution endpoints

**Week 11-12:**

- Frontend: Build report dashboard
- Backend: Create reporting endpoints

---

## 14. Quick Reference: Frontend Dev Workflow

1. **Understand what you're building** - Read the PRD ✓
2. **Define API contracts** - List endpoints with backend dev
3. **Build with mock data** - Don't wait for backend
4. **Integrate real APIs** - When backend is ready
5. **Test thoroughly** - Test all scenarios
6. **Deploy together** - Coordinate with backend

---

## 15. Questions to Ask Your Backend Developer

- What database are we using? (PostgreSQL, MongoDB, etc.)
- How will we handle authentication? (JWT, sessions?)
- What's the API base URL?
- What errors can each endpoint return?
- Do you have API documentation (Swagger/OpenAPI)?
- How will we handle file uploads (PRDs)?
- What's the deployment process?
- How do we test the API? (Postman, etc.)

---

## Next Steps

1. **Immediately:** Share this guide with your backend developer
2. **This week:** Create `API_CONTRACTS.md` together
3. **Next:** Start building signup/login (frontend can use mock)
4. **Then:** Build product pages while backend builds endpoints
5. **Finally:** Integrate real APIs when backend is ready

Good luck! 🚀
