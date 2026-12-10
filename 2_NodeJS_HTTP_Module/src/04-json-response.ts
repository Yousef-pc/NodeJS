// ============================================================================
// TOPIC: JSON Responses & Generic Types in Raw HTTP
// ============================================================================

import http, { IncomingMessage, ServerResponse } from "node:http";

const PORT = 5003;

type User = {
  id: number;
  name: string;
  email: string;
}

// 👈 GENERICS: <T> is a placeholder for any type.
// It allows us to reuse this ApiResponse shape for Users, Products, etc.
type ApiResponse<T> = { 
  success: boolean;
  message: string;
  data?: T; // The actual payload, typed according to whatever T becomes.
  error?: string;
}

const users: User[] = [
  { id: 1, name: "Yousef", email: "yousef@gmail.com" },
  { id: 2, name: "John", email: "john@gmail.com" }
]

// 👈 HELPER FUNCTION: Centralizes JSON response logic.
// The <T> here links the `data` we pass in to the ApiResponse<T> type.
function sendJson<T>(
  res: ServerResponse,
  statusCode: number,
  body: ApiResponse<T>, 
): void {
  res.statusCode = statusCode;
  res.setHeader("Content-Type", "application/json"); 
  res.end(JSON.stringify(body));
}

const server = http.createServer((req: IncomingMessage, res: ServerResponse) => {
  const method = req.method ?? "GET";
  const requestUrl = new URL(req.url ?? "/", `http://${req.headers.host}`);
  const pathname = requestUrl.pathname;

  // GET /
  if (method === "GET" && pathname === "/") {
    sendJson(res, 200, {
      success: true,
      message: "server is running",
      data: {
        routes: ["GET /users"],
      },
    });
    // 👈 `return` exits the entire callback function.
    // Prevents the code from falling through to the 404 response below.
    return; 
  }

  // GET /users
  if (method === "GET" && pathname === "/users") {
    sendJson(res, 200, {
      success: true,
      message: "users fetched successfully",
      data: users,
    });
    return;
  }

  // FALLBACK: 404 Route Not Found
  sendJson(res, 404, { // Note: Status code should be 404, not 200 for missing routes
    success: false,
    message: "Route not found",
    error: `${method} ${pathname} does not exist`,
  });
});

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// ============================================================================
// REFERENCE NOTES: Generics & JSON Responses
// ============================================================================

/*
--- WHY USE A HELPER FUNCTION? ---
Without `sendJson`, you would have to write `res.setHeader(...)` and 
`res.end(JSON.stringify(...))` for every single route. The helper DRYs 
(Don't Repeat Yourself) up the code and ensures every JSON response 
has the exact same structure.

--- WHAT ARE GENERICS (<T>)? 👈 ---
Generics allow you to write reusable, type-safe code. 
Think of `<T>` as a blank spot in a form. When you use `ApiResponse<User>`, 
you fill the blank with `User`. TypeScript then enforces that the `data` 
property matches the `User` type. 

--- THE `return` TRAP ---
In an HTTP server callback, the function only ends when you `return` or 
when it naturally reaches the bottom. Because we are inside `if` statements, 
we MUST return early, otherwise Node will run the fallback `sendJson` and 
crash with "Headers already sent".
*/