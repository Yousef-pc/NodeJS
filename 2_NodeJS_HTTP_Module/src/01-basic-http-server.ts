// ============================================================================
// TOPIC: Raw HTTP Server (node:http)
// ============================================================================

import http, { IncomingMessage, ServerResponse } from "node:http";

const PORT = 5000;

// 1. CREATE THE SERVER
// http.createServer takes a callback that runs for EVERY incoming request.
// req (IncomingMessage): Contains method, url, headers, and the body stream.
// res (ServerResponse): Used to send the status code, headers, and body back.
const server = http.createServer((req: IncomingMessage, res: ServerResponse) => {
  
  // --- REQUEST (req) ---
  // Method: GET, POST, PUT, PATCH, DELETE
  const method = req.method; 
  
  // URL: The path the client is requesting (e.g., "/users")
  const url = req.url; 
  
  // Headers: Metadata sent by the client (browser type, auth tokens, etc.)
  // 👈 Note: Use bracket notation because of the hyphen. Node lowercases headers.
  const userAgent = req.headers["user-agent"]; 

  // --- RESPONSE (res) ---
  // 1. Status Code (200 = OK, 201 = Created, 404 = Not Found, 500 = Error)
  res.statusCode = 200;
  
  // 2. Response Headers
  // Tells the client what type of data is coming (text/plain, application/json, etc.)
  res.setHeader("Content-Type", "text/plain");
  
  // 3. Response Body & Finish
  // res.end() sends the data and closes the connection. 
  // If you forget this, the client (browser) will hang forever waiting for a response.
  res.end(`Basic node server: ${method} | ${url} | ${userAgent}`);
});

// 2. START THE SERVER
// .listen() actually binds the server to the port and starts accepting connections.
server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// ============================================================================
// REFERENCE NOTES: Raw HTTP Servers
// ============================================================================

/*
--- PUT VS. PATCH ---
- PUT: Replaces the entire resource. (If you omit a field, it gets deleted).
- PATCH: Updates only the provided fields. (Leaves other fields untouched).

--- REQ.HEADERS ---
HTTP headers have hyphens (e.g., "content-type"). 
Dot notation (req.headers.content-type) is invalid JS syntax. 
You must use bracket notation: req.headers["content-type"].

--- WHY res.end() IS MANDATORY 👈 ---
Node won't automatically close the HTTP connection. If you set the status and headers 
but forget res.end(), the client will spin forever waiting for the body. 

--- THE MAGIC OF .LISTEN() ---
Before .listen(), the server object is just sitting in memory doing nothing. 
.listen(PORT) tells the OS: "Hey, route any traffic on port 5000 to this Node process."
*/