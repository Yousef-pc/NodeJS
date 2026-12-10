import http, { IncomingMessage, ServerResponse } from "node:http";

const PORT = 5003;

type User = {
  id: number;
  name: string;
  email: string;
}

type ApiResponse<T> = { // what does <T> do here? what's the difference compared to the above type?
  success: boolean;
  message: string;
  data?: T; // what does T mean here? why aren't we declaring any type?
  error?: string;
}

const users: User[] = [
  { id: 1, name: "Yousef", email: "yousef@gmail.com" },
  { id: 2, name: "John", email: "john@gmail.com" }
]

function sendJson<T>(
  res: ServerResponse,
  statusCode: number,
  body: ApiResponse<T>, // why using T here? (there must be a relation between all these Ts)
): void { // what does <T> do here? why before () it's been 
  res.statusCode = statusCode;

  res.setHeader("Content-Type", "application/json"); // so
  // this time it's not plain/text.

  res.end(JSON.stringify(body));
}

const server = http.createServer( // so this time, we need an
  // helper func to handle json response.
  (req: IncomingMessage, res: ServerResponse) => {
    const method = req.method ?? "GET";
    const requestUrl = new URL(req.url ?? "/", `http://${req.headers.host}`);
    const pathname = requestUrl.pathname;

    if (method === "GET" && pathname === "/") {
      sendJson(res, 200, {
        success: true,
        message: "server is running",
        data: {
          routes: ["GET/users"],
        },
      });

      return; // why returning from here finished the
      // http server response? because we are returning inside
      // the if statement, not directly inside the callback.
    }

    if (method === "GET" && pathname === "/users") {
      sendJson(res, 200, {
        success: true,
        message: "users fetched succesfully",
        data: users,
      });

      return;
    }

    sendJson(res, 200, {
      success: false,
      message: "Route not found",
      data: `${method} ${pathname} does not exist`,
    });
  }
);

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});