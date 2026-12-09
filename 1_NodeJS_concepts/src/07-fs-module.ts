// ============================================================================
// TOPIC: File System (fs) Module - Sync, Callback, and Promise APIs
// ============================================================================

import path from "node:path";
import fs from "node:fs";
import fsPromises from "node:fs/promises";

// 1. SETUP PATHS
const DEMO_FOLDER_PATH = path.join(process.cwd(), "file-system", "fs-demo");
const SYNC_FILE_PATH = path.join(DEMO_FOLDER_PATH, "sync-note.txt");
const CALLBACK_FILE_PATH = path.join(DEMO_FOLDER_PATH, "callback-note.txt");
const PROMISE_FILE_PATH = path.join(DEMO_FOLDER_PATH, "promise-note.txt");

type FileResults = {
  style: string;
  fileName: string;
  content: string;
  sizeInBytes: number;
};

// --- SYNCHRONOUS APIS ---
// Use only for build scripts, CLI tools, or local startup scripts.
// NEVER use in an HTTP request handler (blocks the Event Loop).

function ensureDemoFolderExists(): void {
  if (!fs.existsSync(DEMO_FOLDER_PATH)) {
    fs.mkdirSync(DEMO_FOLDER_PATH, { recursive: true });
  }
}

function runSyncExample(): FileResults {
  fs.writeFileSync(SYNC_FILE_PATH, "Created using sync fs.", "utf-8");
  fs.appendFileSync(SYNC_FILE_PATH, " Appended using sync fs.", "utf-8");
  
  const content = fs.readFileSync(SYNC_FILE_PATH, "utf-8");
  const stats = fs.statSync(SYNC_FILE_PATH);

  return {
    style: "sync",
    content,
    fileName: path.basename(SYNC_FILE_PATH),
    sizeInBytes: stats.size,
  };
}

// --- CALLBACK APIS ---
// The old way. Notice the "Callback Hell" (nesting).
// We wrap it in a Promise here so our `main` function can await it cleanly.

function runCallbackExample(): Promise<FileResults> {
  return new Promise((resolve, reject) => {
    fs.writeFile(CALLBACK_FILE_PATH, "Created using callback fs.", "utf-8", (writeError) => {
      if (writeError) return reject(writeError);

      fs.appendFile(CALLBACK_FILE_PATH, " Appended using callback fs", "utf-8", (appendError) => {
        if (appendError) return reject(appendError);

        fs.readFile(CALLBACK_FILE_PATH, "utf-8", (readError, content) => {
          if (readError) return reject(readError);
          
          fs.stat(CALLBACK_FILE_PATH, (statError, stats) => {
            if (statError) return reject(statError);

            // 👈 Why do we use {}? Because JS functions only return ONE value.
            // We bundle all the data into one object.
            resolve({
              style: "callback",
              content,
              fileName: path.basename(CALLBACK_FILE_PATH),
              sizeInBytes: stats.size,
            });
          });
        });
      });
    });
  });
}

// --- PROMISE APIS ---
// The modern standard. Clean, flat, and requires no nesting.

async function runPromiseExample(): Promise<FileResults> {
  // 👈 BUG FIX: You MUST await these, or readFile might run before writeFile finishes!
  await fsPromises.writeFile(PROMISE_FILE_PATH, "Created using promise APIs. ", "utf-8");
  await fsPromises.appendFile(PROMISE_FILE_PATH, "Appended using promise APIs. ", "utf-8");

  const content = await fsPromises.readFile(PROMISE_FILE_PATH, "utf-8");
  const stats = await fsPromises.stat(PROMISE_FILE_PATH);
  
  return {
    style: "promise",
    content,
    fileName: path.basename(PROMISE_FILE_PATH),
    sizeInBytes: stats.size
  };
}

// --- EXECUTION ---

async function main(): Promise<void> {
  try {
    ensureDemoFolderExists();
    
    const syncResult = runSyncExample();
    const callbackResult = await runCallbackExample();
    const promiseResult = await runPromiseExample();

    console.log([syncResult, callbackResult, promiseResult]);
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown error";
    console.error("file system error:", message);
  }
}

main();

// ============================================================================
// REFERENCE NOTES: FS Module
// ============================================================================

/*
--- THE 3 FLAVORS OF FS ---
1. Sync: fs.readFileSync (Blocks the Event Loop).
2. Callback: fs.readFile (Old, leads to callback hell).
3. Promise: fsPromises.readFile (Modern, recommended).

--- CALLBACK HELL ---
Notice how the callback version nests deeper and deeper (a "pyramid of doom"). 
This makes error handling a nightmare. Promises flatten it out.

--- THE SINGLE RETURN RULE ---
JavaScript functions can only return ONE value. When resolving a Promise, 
if you need to return multiple things, wrap them in an object: resolve({ a, b, c }).
*/