// ============================================================================
// TOPIC: Path Module (Building and Parsing File Paths)
// ============================================================================

import path from "node:path";

// 1. CURRENT WORKING DIRECTORY
// process.cwd() returns the folder from where your Node.js process started.
// (Note: This is different from the file's directory! We'll cover that later).
const projectRoot = process.cwd();
console.log("Project Root:", projectRoot);

// 2. PATH.JOIN (Building Paths Safely)
// BAD PRACTICE: projectRoot + "/uploads/" + filename
// GOOD PRACTICE: path.join() handles OS-specific separators (Windows \ vs Mac /)
// and cleans up extra slashes automatically.
// Note: path.join() ONLY creates the string. It does NOT create the folder.
const userId = "42";
const originalFileName = "profile.photo.png";

const uploadFilePath = path.join(
  projectRoot, 
  "uploads", 
  "users", 
  userId, 
  originalFileName
);
console.log("Upload Path:", uploadFilePath);

// 3. PARSING PATHS
// path.basename() -> returns the final part (the file name)
// path.extname()  -> returns the extension (suffix). Returns "" if folder.
// path.dirname()  -> returns the parent folder path (everything before the file)
const fileName = path.basename(uploadFilePath);
const fileExt = path.extname(uploadFilePath);
const parentFolder = path.dirname(uploadFilePath);

console.log("File Name:", fileName);
console.log("Extension:", fileExt);
console.log("Parent Folder:", parentFolder);

// ============================================================================
// REFERENCE NOTES: Path Module
// ============================================================================

/*
--- WHY USE PATH.JOIN? ---
It prevents cross-platform bugs. Windows uses `\` and Mac/Linux use `/`. 
If you hardcode slashes, your app might crash when deployed to a different OS. 
path.join() automatically uses the correct separator.

--- PROCESS.CWD() VS. __DIRNAME ---
- process.cwd(): The folder where you ran the `node` or `pnpm dev` command.
- import.meta.dirname: The folder where the current file actually lives.
If your script needs to read a file sitting next to it, use import.meta.dirname. 
If it needs to read a file relative to the project root, use process.cwd().
*/