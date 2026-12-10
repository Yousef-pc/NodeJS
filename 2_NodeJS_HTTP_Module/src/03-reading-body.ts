// ============================================================================
// TOPIC: Reading Request Body & Routing (Raw HTTP)
// ============================================================================

import http, { IncomingMessage, ServerResponse } from "node:http";

const PORT = 5002;

type CreateUserBody = {
  name?: string; // `?` means the property is optional
  email?: string;
}

const server = http.createServer((req: IncomingMessage, res: ServerResponse) => {
  const method = req.method ?? "GET";

  // req.url in raw Node is just the path (e.g. "/users?page=1").
  // We pass a base URL so the URL constructor can parse it properly.
  const requestUrl = new URL(req.url ?? "/", `http://${req.headers.host}`); 
  const pathname = requestUrl.pathname;

  res.setHeader("Content-Type", "text/plain");

  // --- ROUTE: POST /users ---
  if (method === "POST" && pathname === "/users") {
    const chunks: Buffer[] = []; 

    // Listen for incoming body chunks
    req.on("data", (chunk: Buffer) => {
      chunks.push(chunk);
    });

    // Register the error listener HERE
    req.on("error", () => {
      res.statusCode = 500;
      res.end("failed to read request body");
    });

    req.on("end", () => {
      try {
        // Convert the raw bytes into a readable UTF-8 string
        const rawBody = Buffer.concat(chunks).toString("utf-8");

        if (!rawBody) {
          res.statusCode = 400; // Client error
          res.end("request body is required");
          return;
        }

        // Type Assertion: We promise TS this is the correct shape. 
        // It does not validate the data at runtime!
        const body = JSON.parse(rawBody) as CreateUserBody; 

        if (!body.name || !body.email) {
          res.statusCode = 400;
          res.end("name and email are required");
          return;
        }

        res.statusCode = 201; // 201 Created
        res.end(`user with name("${body.name}") and email("${body.email}") created`);
        return;

      } catch {
        res.statusCode = 400;
        res.end("JSON body is invalid");
      }
    });

    return; // Exit the request handler; wait for the stream to finish
  }

  // --- ROUTE: Wrong Method on /users ---
  if (method !== "POST" && pathname === "/users") {
    res.statusCode = 405; // 405 Method Not Allowed is more accurate than 404
    res.end(`method ${method} is not allowed for ${pathname}`);
    return;
  }

  // --- ROUTE: Not Found ---
  res.statusCode = 404;
  res.end("route not found");
});

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});