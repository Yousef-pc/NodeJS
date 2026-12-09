// ============================================================================
// TOPIC: Streams (Handling Data Piece by Piece)
// ============================================================================

import { Readable, Transform, Writable } from "node:stream";
import { pipeline } from "node:stream/promises";

// Streams process data in small pieces (chunks) instead of loading it all at once.
// Use cases: Reading large files, uploading/downloading files, video processing, compression.
// Why? Memory efficiency. You don't load a 500MB file into RAM; you process a 64KB chunk, 
// throw it away, and move to the next.

// 1. READABLE STREAM (Source)
// Data comes from here. Each item in the array is a chunk.
const readableStream = Readable.from([
  "Hello ",
  "from ",
  "NodeJS ",
  "streams"
]);

// 2. TRANSFORM STREAM (Modifier)
// Reads the chunk, changes it, and passes it forward.
// Note: `chunk` is a Buffer (as we learned in the buffers module).
const uppercaseTransform = new Transform({
  transform(chunk, encoding, callback) {
    const text = chunk.toString();
    
    // callback(error, data). Passing `null` means no error. 
    // The second argument is the transformed chunk passed to the next stream.
    callback(null, text.toUpperCase()); 
  }
});

// 3. WRITABLE STREAM (Destination)
// Where the final data goes (e.g., a file, an HTTP response).
const writableString = new Writable({
  write(chunk, encoding, callback) {
    console.log("received chunk:", chunk.toString());
    
    // Must call callback() to tell Node "I'm done processing this chunk, send the next one"
    callback(); 
  }
});

// 4. PIPELINE (The Connector)
// Connects the streams together. If any stream fails, the pipeline catches it.
async function main(): Promise<void> {
  try {
    await pipeline(readableStream, uppercaseTransform, writableString);
    console.log("Stream completed");
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown error";
    console.error("stream failed:", message);
  }
}

main();

// ============================================================================
// REFERENCE NOTES: Streams
// ============================================================================

/*
--- THE 4 STREAM TYPES ---
1. Readable: Data source (e.g., HTTP request body, reading a file).
2. Writable: Data destination (e.g., HTTP response, writing to a file).
3. Transform: Modifies data as it passes through (e.g., gzip compression, uppercasing).
4. Duplex: Both Readable and Writable (e.g., a network socket).

--- WHY CALLBACK() IS CRITICAL 👈 ---
In Transform and Writable streams, if you don't call `callback()`, the stream pauses 
and hangs forever. It's Node's way of saying "Backpressure" (slowing down the source 
because the destination is busy).

--- PIPELINE VS PIPE ---
`stream.pipe()` is the old way. `pipeline()` is the modern way. Pipeline automatically 
handles error handling and cleanup, so you don't have to listen for 'error' on every 
single stream individually.
*/