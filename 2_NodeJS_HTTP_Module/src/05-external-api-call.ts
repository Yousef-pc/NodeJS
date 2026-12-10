// ============================================================================
// TOPIC: External HTTP Requests (Fetch, AbortController, Data Transformation)
// ============================================================================

const API_URL = "https://jsonplaceholder.typicode.com/users/1";

// The raw data format we receive from the external API
type PlaceholderUser = {
  id: number;
  name: string;
  email: string;
  company: {
    name: string;
  };
}

// The clean data format our application actually needs
type PublicUser = {
  id: number;
  name: string;
  email: string;
  company: string;
}

// 1. DATA TRANSFORMATION
// Never expose raw external API data directly to your frontend. 
// Map it to your own database/application shape.
function transformUser(rawData: PlaceholderUser): PublicUser {
  return {
    id: rawData.id,
    name: rawData.name,
    email: rawData.email,
    company: rawData.company.name, // Flattening the nested object
  };
}

// 2. FETCHING WITH TIMEOUT
async function fetchExternalUser(): Promise<void> {
  // AbortController allows us to cancel an in-progress fetch request.
  const controller = new AbortController();

  // If the API takes longer than 5000ms, abort the request.
  const timer = setTimeout(() => {
    controller.abort();
  }, 5000);

  try {
    const response = await fetch(API_URL, {
      method: "GET",
      signal: controller.signal, // Connects this request to the AbortController
    });

    // 👈 FETCH RESOLVES ON HTTP ERRORS TOO (e.g., 404, 500)
    // We must manually check response.ok
    if (!response.ok) {
      console.error(`upstream api failed with http ${response.status}`);
      return; // Exit early if the API returned an error status
    }

    // Parse the JSON and cast it to our expected type
    const rawData = (await response.json()) as PlaceholderUser; 
    const user = transformUser(rawData);

    console.log("Transformed User:", user);

  } catch (error) {
    // Check if the error was caused by our controller.abort()
    if (error instanceof Error && error.name === "AbortError") {
      console.log("request failed because upstream api took so long");
      return;
    }

    const message = error instanceof Error ? error.message : "unknown error";
    console.error("External API failed:", message);

  } finally {
    // 👈 finally runs whether it succeeds or fails. 
    // Clear the timer so Node doesn't keep the process alive.
    clearTimeout(timer); 
  }
}

fetchExternalUser();

// ============================================================================
// REFERENCE NOTES: External Fetching
// ============================================================================

/*
--- NETWORK ERRORS VS HTTP ERRORS 👈 ---
- Network Error (DNS fail, no internet): Throws an error -> caught in `catch`.
- HTTP Error (404, 500): fetch() resolves successfully. `response.ok` is false, 
  but `response.status` contains the code.

--- WHAT IS ABORTCONTROLLER? ---
A standard Web API (built into Node and Browsers) that lets you cancel async 
tasks. You pass `controller.signal` to fetch. When you call `controller.abort()`, 
the fetch throws an `AbortError`.

--- SCOPE IN TRY/CATCH/FINALLY ---
Variables declared BEFORE the try block (like `timer`) are accessible inside 
`try`, `catch`, and `finally`. If declared inside `try`, they are NOT accessible 
in `catch` or `finally`.

--- WHY TRANSFORM DATA? ---
External APIs often have ugly, nested, or irrelevant data. Transforming it 
(like we did with `company.name` -> `company`) protects your app from breaking 
if the external API changes its structure.
*/