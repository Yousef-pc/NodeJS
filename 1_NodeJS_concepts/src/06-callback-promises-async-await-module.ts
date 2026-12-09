// ============================================================================
// TOPIC: Callbacks, Promises, and Async/Await
// ============================================================================

// Mock Data
type User = {
  id: number;
  name: string;
  role: "user" | "super-admin";
}

const users: User[] = [
  { id: 1, name: "Yousef", role: "super-admin" },
  { id: 2, name: "John", role: "user" },
  { id: 3, name: "Jack", role: "user" },
];

// ============================================================================
// 1. CALLBACKS (The old Node.js way)
// ============================================================================

// 👈 NODE.JS CALLBACK PATTERN: (error, result)
// Always pass an error as the first argument. If it's null, the operation succeeded.
function findUserWithCallback(
  userId: number,
  callback: (error: Error | null, user?: User) => void,
): void {
  // Simulating a database query with a 500ms delay
  setTimeout(() => {
    const user = users.find(u => u.id === userId);

    if (!user) {
      callback(new Error(`user with id ${userId} was not found`));
      return;
    }

    callback(null, user); // No error, pass the result
  }, 500);
}

findUserWithCallback(3, (error, user) => {
  if (error) {
    console.log("callback error:", error.message);
    return;
  }
  console.log("callback result:", user?.id, user?.name, user?.role);
});

// ============================================================================
// 2. PROMISES (The modern wrapper)
// ============================================================================

// 👈 PROMISIFICATION: We wrap the callback logic inside `new Promise`.
// If it fails, call `reject()`. If it succeeds, call `resolve()`.
function findUserWithPromise(userId: number): Promise<User> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const user = users.find(u => u.id === userId);

      if (!user) {
        reject(new Error(`user with id ${userId} was not found`));
        return;
      }

      resolve(user);
    }, 1000);
  });
}

// Using .then() and .catch() to consume the Promise
findUserWithPromise(1)
  .then((user) => {
    console.log("promise result:", user?.id, user?.name, user?.role);
  })
  .catch((error: Error) => {
    console.log("promise error:", error.message);
  });

// ============================================================================
// 3. ASYNC/AWAIT (Syntactic sugar over Promises)
// ============================================================================

async function findUserWithAsyncAwait(userId: number): Promise<void> {
  try {
    // `await` pauses this function until the Promise resolves/rejects.
    // It makes async code read like synchronous code.
    const user = await findUserWithPromise(userId);
    console.log("async/await result:", user?.id, user?.name, user?.role);
  } catch (error) {
    // 👈 TypeScript strictly types errors as `unknown`. You must check the instance.
    const message = error instanceof Error ? error.message : "unknown error";
    console.log("async/await error:", message);
  }
}

findUserWithAsyncAwait(2);

// ============================================================================
// REFERENCE NOTES: Async Patterns & Interviews
// ============================================================================

/*
--- WHAT IS A CALLBACK? ---
A function passed as an argument to another function, to be executed later.
In Node.js, the convention is `(error, data)`. 

--- WHAT IS PROMISIFICATION? ---
The act of taking an older callback-based function (like `fs.readFile`) and 
wrapping it in a `new Promise()` so you can use `.then()` or `async/await` with it. 
Node actually has a built-in utility for this: `util.promisify()`.

--- INTERVIEW ALERT 👈 ---
You noted that 25-30% of interviews ask you to "implement a custom promise". 
Interviewers ask this to see if you understand the Event Loop and microtasks. 
They want to see if you can write a class with `then()`, `catch()`, and `resolve()/reject()` 
without using the native `Promise` object.

--- WHY ASYNC/AWAIT? ---
Before async/await, heavy async logic led to "Callback Hell" (nested callbacks 
5 layers deep) or long `.then()` chains. Async/await flattens the code.
*/