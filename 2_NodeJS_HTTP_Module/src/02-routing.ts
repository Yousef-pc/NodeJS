import http, { IncomingMessage, ServerResponse } from "node:http";

const PORT = 5001;

const server = http.createServer(
  (req: IncomingMessage, res: ServerResponse) => {
    const method = req.method ?? "GET"; // So we know that each req has a method, so why do we do ?? "GET"? Is it a best practive senior engeeniers would do?

    // we already know about req.url
    // http://localhost:5001/users -> /users
    // http://localhost:5001/users?id=1 -> /users?id=1
    // but there are situations in which we only need the
    // /users, not /users?id=1.
    // so, we need to convert this req.url into a url object.
    // and then we're gonna read the pathname.

    const requestUrl = new URL(req.url ?? "/", `http:${req.headers.host}`);
    const pathname = requestUrl.pathname;

    res.setHeader("Content-Type", "text/plain");

    if (method === "GET" && pathname === "/health") {
      res.statusCode = 200;
      res.end("server is healthy");
      return;
    }

    if (method === "GET" && pathname === "/users") {
      res.statusCode = 200;
      res.end("list of users: jack, john, bruce");
      return;
    }

    if (method === "POST" && pathname === "/users") {
      res.statusCode = 201; // 201 is for when you wanna
      // create something.
      res.end("user created successfully");
      return;
    }

    res.statusCode = 401; // 401 means this route isn't
    // present (not found).

    res.end("route not found");
  }
);

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
})