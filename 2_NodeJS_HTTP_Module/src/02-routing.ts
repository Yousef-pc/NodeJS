// ============================================================================
// TOPIC: Basic HTTP Routing (Raw Node.js)
// ============================================================================

import http, { IncomingMessage, ServerResponse } from "node:http";

const PORT = 5001;

const server = http.createServer((req: IncomingMessage, res: ServerResponse) => {
  
  // 1. DEFENSIVE METHOD CHECK
  // req.method is typed as `string | undefined`. We fallback to "GET" 
  // to satisfy TypeScript and protect against malformed TCP packets.
  const method = req.method ?? "GET"; 

  // 2. PARSING THE URL
  // req.url only gives us the path (e.g., "/users?id=1").
  // We create a new URL object to easily separate the pathname from the query.
  // Note: We pass a base URL (http://hostname) because the URL constructor requires it.
  const requestUrl = new URL(req.url ?? "/", `http://${req.headers.host}`);
  const pathname = requestUrl.pathname;

  // 3. RESPONSE HEADERS
  // Set the content type for all routes. 
  res.setHeader("Content-Type", "text/plain");

  // --- ROUTES ---

  // GET /health
  if (method === "GET" && pathname === "/health") {
    res.statusCode = 200;
    res.end("server is healthy");
    return; // MUST return to prevent further code execution
  }

  // GET /users
  if (method === "GET" && pathname === "/users") {
    res.statusCode = 200;
    res.end("list of users: jack, john, bruce");
    return;
  }

  // POST /users
  if (method === "POST" && pathname === "/users") {
    res.statusCode = 201; // 201 Created
    res.end("user created successfully");
    return;
  }

  // --- FALLBACK: ROUTE NOT FOUND ---
  // 👈 FIXED: Changed 401 to 404. 401 means Unauthorized (need to log in). 
  // 404 means the route doesn't exist.
  res.statusCode = 404; 
  res.end("route not found");
});

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// ============================================================================
// REFERENCE NOTES: HTTP Routing
// ============================================================================

/*
--- WHY DO WE USE RETURN? ---
In raw Node, once you call res.end(), the response is sent. However, the function 
does NOT automatically stop executing. If you don't add `return`, the code will 
continue checking the other `if` statements and might try to send a second response 
(causing the ERR_STREAM_WRITE_AFTER_END crash we saw earlier).

--- STATUS CODES CHEAT SHEET 👈 ---
- 200 OK: Standard success.
- 201 Created: Success, and a new resource was created (e.g., POST).
- 400 Bad Request: Client sent invalid data (e.g., missing fields).
- 401 Unauthorized: Client is not authenticated (needs to log in).
- 404 Not Found: The requested route or resource doesn't exist.
- 500 Internal Server Error: The server crashed or failed.
*/