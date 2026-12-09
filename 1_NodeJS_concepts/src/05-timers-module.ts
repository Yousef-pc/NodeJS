// ============================================================================
// TOPIC: Timers Module (Delays, Intervals, Promises, Event Loop)
// ============================================================================

// In Node.js, standard timers (setTimeout, setInterval, setImmediate) are GLOBAL. 
// You do not need to import them. 
// However, to use the promise-based timer, we must import it explicitly:
import { setTimeout as sleep } from "node:timers/promises";

// 1. BASIC TIMEOUT
function runSetTimeoutExample(): void {
  console.log("1. settimeout example started");
  
  setTimeout(() => {
    console.log("2. this runs after 1 second");    
  }, 1000);
  
  // Node does NOT block. It registers the timer and moves on instantly.
  console.log("3. this will run immediately. Node won't wait");
}

// 2. CLEARING A TIMER
function runClearTimeoutExample(): void {
  const timerId = setTimeout(() => {
    console.log("this timer is not going to run");
  }, 2000);

  // We cancel the timer immediately before 2 seconds pass.
  clearTimeout(timerId);
  console.log("4. clearTimeout canceled the 2 second timer");
}

// 3. INTERVALS (Repeating Tasks)
function runSetIntervalExample(): void {
  let count = 0;

  const setIntervalId = setInterval(() => {
    count++;
    console.log(`5. setInterval tick: ${count}`);

    // Always clear the interval when done, or it runs forever!
    if (count === 5) {
      clearInterval(setIntervalId);
      console.log("6. setInterval stopped");
    }
  }, 1000);
}

// 4. SETIMMEDIATE
function runSetImmediateExample(): void {
  // setImmediate runs AFTER the current synchronous code finishes, 
  // but BEFORE timers (like setTimeout).
  setImmediate(() => {
    console.log("7. setImmediate callback");
  });

  console.log("8. synchronous code after setImmediate");
}

// 5. PROMISE-BASED TIMERS (Modern Async/Await)
async function runPromiseTimerExample(): Promise<void> {
  console.log("9. waiting for promise based timer");
  
  // sleep is just setTimeout wrapped in a Promise. 
  // It pauses this async function for 6 seconds without blocking the Event Loop.
  await sleep(6000);

  console.log("10. promise based timer finishes after 6 seconds");
}

function runTimerDemo(): void {
  runSetTimeoutExample();
  runClearTimeoutExample();
  runSetIntervalExample();
  runSetImmediateExample();
  
  // We must use .catch() here because we are not awaiting runPromiseTimerExample
  runPromiseTimerExample().catch((error: unknown) => {
    console.log("promise based timer test failed", error);
  });
}

runTimerDemo();

// ============================================================================
// REFERENCE NOTES: Timers & Event Loop Phases
// ============================================================================

/*
--- GLOBAL VS. MODULE IMPORTS 👈 ---
Standard timers (setTimeout, setInterval) are Global Objects. 
But `node:timers/promises` provides a cleaner, Promise-wrapped version of setTimeout, 
which allows us to use `await sleep(ms)` instead of wrapping it in `new Promise()`.

--- EXECUTION ORDER ---
When you run this file, the output will surprise you:
1. Synchronous code runs first (Logs 1, 3, 4, 8, 9).
2. `setImmediate` runs next in the Event Loop (Log 7).
3. Timers fire based on when they finish (Log 2, 5, etc.).

--- THE `unref()` TRICK ---
If you want a timer to NOT keep the Node process alive (e.g., a background heartbeat), 
you can use `timerId.unref()`. It tells Node: "If this is the only thing left running, 
just exit."
*/