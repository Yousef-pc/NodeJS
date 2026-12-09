// ============================================================================
// TOPIC: Buffers (Raw Binary Data)
// ============================================================================

// Buffers represent raw binary data (bytes).
// Used for: Reading files, receiving HTTP bodies, streams, images, hashing.

// 1. STRING VS. BUFFER
// Strings are human-readable text. Buffers are raw bytes (memory).
const textBuffer = Buffer.from("Node");

// If you log a Buffer, Node prints it in Hexadecimal format.
console.log(textBuffer); // <Buffer 4e 6f 64 65>

// You can convert it back to a human-readable string.
console.log(textBuffer.toString("utf-8")); // "Node"

// The .length of a buffer is the number of BYTES, not characters.
const engBuffer = Buffer.from("Hello");
console.log(engBuffer.length); // 5 bytes

// 2. ALLOCATING MEMORY (Creating empty buffers)
// Buffer.alloc(size) creates a buffer of that size, filled with zeros.
const fixedBuffer = Buffer.alloc(5);
console.log("empty fixed buffer:", fixedBuffer);

// You can write into the buffer. It won't grow. It stops at the max size.
fixedBuffer.write("API");
console.log("fixed buffer after write:", fixedBuffer);
console.log("fixed buffer as text:", fixedBuffer.toString("utf-8"));

// 3. CHUNKS & CONCATENATION
// When receiving large data (like a video or a large file over HTTP), 
// Node doesn't send it all at once. It sends it in "chunks" (pieces).
const chunks = [
  Buffer.from("Hello "),
  Buffer.from("Node"),
  Buffer.from("JS")
];

// Buffer.concat merges the chunks back together.
const combinedBuffer = Buffer.concat(chunks);

console.log(combinedBuffer); 
console.log(combinedBuffer.toString()); // "Hello NodeJS"

// ============================================================================
// REFERENCE NOTES: Buffers
// ============================================================================

/*
--- WHY BUFFERS? ---
JavaScript historically couldn't handle raw binary data well. 
Buffers were created by Node.js to handle streams (like reading a file piece by piece) 
and TCP streams (network data) without crashing the memory.

--- HEX FORMAT ---
When Node prints <Buffer 4e 6f 64 65>, those are hexadecimal numbers. 
4e = 78 (ASCII for 'N'), 6f = 111 (ASCII for 'o'). 

--- MEMORY CAVEAT 👈 ---
Buffer.alloc(5) zeros out the memory (safe but slightly slower).
Buffer.allocUnsafe(5) does NOT zero out the memory (faster, but could 
contain sensitive leftover data from other processes). Use .alloc() by default.
*/