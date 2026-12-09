// ============================================================================
// TOPIC: Process Object (Env Vars, CLI Args, Exit Codes, Lifecycle Events)
// ============================================================================

import process from "node:process";

// 1. ENVIRONMENT VARIABLES (process.env)
// process.env values are always strings or undefined.
// Never hardcode secrets (DB URLs, API keys) in source code. 
// Always provide a fallback default if needed.
const nodeEnv = process.env.NODE_ENV ?? "development";
const port = Number(process.env.PORT ?? 3000);

// 2. CLI ARGUMENTS (process.argv)
/* 
  process.argv is an array:
  [0] = /path/to/node
  [1] = /path/to/your-file
  [2] = first custom argument (e.g., "start")
*/
const command = process.argv[2] ?? "start";

// Flags can be detected using .includes()
const shouldFail = process.argv.includes("--fail");
const shouldCrash = process.argv.includes("--crash");

// 3. LIFECYCLE EVENTS (process.on)
// MUST be placed at the TOP of your file, before any code that might exit.
// This ensures Node "plugs in the doorbell" before anyone presses the button.
process.on("exit", (code) => {
  console.log(`Process finished with exit code ${code}`);
});

// ============================================================================
// APPLICATION LOGIC
// ============================================================================

function runApp(): void {
  console.log(`Command: ${command}`);
  console.log(`Environment: ${nodeEnv}`);
  console.log(`Port: ${port}`);

  // Exit Code 1 = Failure (used for CI/CD to halt deployments)
  if (shouldFail) {
    console.error("Manual failure triggered with --fail flag");
    process.exit(1); 
  }

  // Exit Code 2 = Specific DB Failure (example of custom error codes)
  if (shouldCrash) {
    console.error("Manual crash triggered with --crash flag");
    process.exit(2); 
  }
}

// Execute the app
runApp();

// ============================================================================
// REFERENCE NOTES: Methods vs. Events & Production Usage
// ============================================================================

/* 
--- WHAT IS THE PROCESS OBJECT? ---
It is Node.js's bridge to the Operating System.
It is a global object that holds the current state of your running application 
and lets you control its lifecycle. It gives you the ability to:
- Look outward (Read): Read environment variables and CLI arguments.
- Look inward (State): Check memory usage, current directory, Node version.
- Control lifecycle (Act): Listen for system signals, and kill the app.

--- METHODS VS. EVENTS ---
- A Method is a function (an action). e.g., .on(), .emit(), .readFile().
- An Event is a string (a signal). e.g., "exit", "data", "userSignup".
- Doorbell analogy: 
  - The method is pressing the button.
  - The event is the "Ding-Dong" sound.

--- EXIT CODES ---
- 0 = Success
- 1 = General Failure
- 2+ = Specific Failures (e.g., DB error)
- Used by CI/CD (GitHub Actions, Vercel) and Docker/K8s to decide 
  whether to deploy, restart, or halt.

--- WHY process.on("exit") IS PLACED AT THE TOP ---
Node executes code top-to-bottom. If an error halfway down calls 
process.exit(1), the process kills itself immediately. If the listener 
was at the bottom, it would never be registered in time.

--- ASYNC LIMITATIONS ---
When "exit" fires, the Event Loop is already shutting down. 
You CANNOT do async work (like await fetch() or DB writes) inside 
the exit listener. It will be ignored. Only use it for SYNCHRONOUS 
final cleanup (e.g., printing a final log).

--- WARNING: AGGRESSIVE EXIT ---
process.exit() is aggressive and will cut off background database 
writes mid-flight. In real production, it's usually better to throw 
an error and let the server crash naturally, or gracefully close 
the server first, then exit.
*/