# Mock Server Setup for Pump Drive App

## Why a Mock Server?

This project is currently frontend-only. Since the real backend API is not yet available, we use a mock server to simulate API responses. This allows the team to build and test features without waiting for backend development.

**Goals:**
- Use a well-known, free mock server tool.
- Simulate key API endpoints based on the API spec.
- Make it easy to integrate with the React project and swap out for the real backend later.

---

## How to Run the Project with Mock Server (Docker)

### 1. Prerequisites

- [Docker](https://www.docker.com/) installed on your machine.

### 2. Run the Project

## Environment Variables

Before running the project, make sure you have a `.env` file in your project root.  
You can copy the provided `example.env` file and rename it to `.env`.

**Contents of `example.env`:**
```
VITE_API_URL=http://localhost:3001
```

This variable sets the API base URL for the frontend.  
When you switch to the real backend, simply update this value.

---


**Unblocked Internet (no special certificates needed):**

```sh
MSYS_NO_PATHCONV=1 docker run -it --rm --name react \
  -p 5173:5173 -p 3001:3001 \
  -v ${PWD}:/app \
  -w /app \
  node:18 bash -c "\
    npm install -g json-server && \
    npm install && \
    json-server --host 0.0.0.0 --port 3001 --watch mock/db.json & \
    npm run dev -- --host"
```

**If you use NetFree (need special certificates):**

```sh
docker run -it --rm --name react \
  -p 5173:5173 -p 3001:3001 \
  -v ${PWD}:/app \
  -w /app \
  -e NODE_EXTRA_CA_CERTS=/etc/ssl/certs/ca-certificates.crt \
  -e REQUESTS_CA_BUNDLE=/etc/ssl/certs/ca-certificates.crt \
  -e SSL_CERT_FILE=/etc/ssl/certs/ca-certificates.crt \
  node:18 bash -c "\
    curl -s https://netfree.link/dl/unix-ca.sh | sh && \
    npm install -g json-server && \
    npm install && \
    json-server --host 0.0.0.0 --port 3001 --watch mock/db.json & \
    npm run dev -- --host"
```

---

## How it Works

- **json-server** serves the mock API from `mock/db.json` on port `3001`.
- The React app runs on port `5173`.
- The frontend makes real HTTP requests to the mock API (e.g., `http://localhost:3001`).

---

## Example: How to Call the Mock API from React

Here is a simple example of how to fetch data from the mock API in your React component:

```tsx

async function fetchTransports(token?: string) {
  const res = await fetch(`${import.meta.env.VITE_API_URL}/TransportsList`, {
    // If your endpoint requires authentication, include the token header:
    // headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error("Failed to fetch transports");
  const data = await res.json();
  return data;
}

```

- For open endpoints (no authentication), you can omit the `headers` line.
- For protected endpoints, uncomment and provide the token.

You can use this function inside a `useEffect` or any async handler in your React



## Endpoints Provided

- `/companyDetails`
- `/users`
- `/TransportsList`
- `/documents`
- `/privacyPolicy`
- (and any others you add to `mock/db.json`)

Supports all CRUD operations (GET, POST, PUT, DELETE).

---

## Swapping to Real Backend

When the real backend is ready, just update your API URL in the `.env` file (e.g., `VITE_API_URL`) and remove the mock server step.

---

## Troubleshooting

- Make sure both ports (`5173` for React, `3001` for API) are exposed and not blocked by a firewall.
- If you change `.env` or `mock/db.json`, restart the Docker container.

---

## More Info

- [json-server documentation](https://github.com/typicode/json-server)
-