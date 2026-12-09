// ============================================================================
// TOPIC: URL Module (Parsing and Constructing URLs)
// ============================================================================

// Note: URL and URLSearchParams are global objects in Node.js. 
// You do not need to import them from "node:url".

// 1. PARSING A URL
// https://api.example.com/users?page=2&limit=10
function runUrlDemo(): void {
  const apiUrl = new URL("https://acedevhub.com/users?page=2&limit=10&sort=latest");

  // Accessing different parts of the URL
  console.log("Full URL:", apiUrl.href);
  console.log("Protocol:", apiUrl.protocol);   // "https:"
  console.log("Hostname:", apiUrl.hostname);   // "acedevhub.com"
  console.log("Pathname:", apiUrl.pathname);   // "/users"
  console.log("Search:", apiUrl.search);       // "?page=2&limit=10&sort=latest"

  // 2. READING QUERY PARAMETERS
  // searchParams gives you a clean API to extract values after the "?"
  const page = apiUrl.searchParams.get("page");
  const limit = apiUrl.searchParams.get("limit");
  const sort = apiUrl.searchParams.get("sort");
  
  console.log("Query Params:", { page, limit, sort });

  // 3. MODIFYING QUERY PARAMETERS
  // If the param exists, it updates it. If it doesn't, it appends it.
  apiUrl.searchParams.set("page", "10");
  apiUrl.searchParams.set("limit", "20");

  console.log("Updated URL:", apiUrl.href);

  // 4. CONSTRUCTING QUERY STRINGS FROM SCRATCH
  // Useful when building a request to an external API (like Stripe or GitHub)
  const queryParams = new URLSearchParams({
    search: "Node js",
    page: "1",
    limit: "5",
  });

  console.log("Constructed Query String:", queryParams.toString()); 
  // "search=Node+js&page=1&limit=5"
}

runUrlDemo();

// ============================================================================
// REFERENCE NOTES: URL Module
// ============================================================================

/*
--- WHAT DOES THE URL MODULE DO? ---
It saves you from writing messy string manipulation (like .split("?") or .match(regex)) 
to figure out what a user is requesting.

--- URL VS. URLSEARCHPARAMS 👈 ---
- `new URL(string)`: Parses the whole URL (protocol, hostname, path).
- `new URLSearchParams(object)`: Builds ONLY the query string part (e.g., "?page=1"). 
  It automatically handles URL-encoding (spaces become `+` or `%20`).

--- REAL BACKEND USE CASE ---
When you build a raw HTTP server later, the incoming request object will have 
a `req.url` property (like "/users?page=2"). You will pass that into `new URL()` 
to extract the query parameters and decide what data to send back.
*/