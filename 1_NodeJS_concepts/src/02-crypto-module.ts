// ============================================================================
// TOPIC: Crypto Module (UUIDs, Random Bytes, Hashing, HMAC)
// ============================================================================

import crypto from "node:crypto";

// 1. RANDOM UUID (Universally Unique Identifier)
// Use case: User IDs, Order IDs, Request IDs, Session IDs.
// Generates a unique 36-character string (v4).
const requestId = crypto.randomUUID();
console.log("Request ID:", requestId);

// 2. SECURE RANDOM BYTES
// Use case: Password reset tokens, Email verification, API keys.
// crypto.randomBytes(16) generates 16 raw bytes of entropy.
// .toString("hex") converts it to a readable 32-character string.
const resetToken = crypto.randomBytes(16).toString("hex");
console.log("Reset Token:", resetToken);

// 3. HASHING (One-way conversion)
// Use case: Verifying file integrity, checking if data changed.
// It converts data to a fixed-length string. You CANNOT reverse a hash.
const text = "Hello node";
const hash = crypto.createHash("sha256").update(text).digest("hex");
console.log("SHA-256 Hash:", hash);

// 4. HMAC (Hash-based Message Authentication Code)
// Use case: Webhooks (Stripe/GitHub), signed tokens.
// It's a hash + a secret key. It proves the data hasn't changed AND 
// that the sender knows the secret.
const secret = "my-mega-secret-key";
const invalidSecret = "my-fake-secret";
const message = "user_id=1";

// Valid signature (using the correct secret)
const signature = crypto.createHmac("sha256", secret).update(message).digest("hex");

// Verification simulations
const signatureForVerify = crypto.createHmac("sha256", secret).update(message).digest("hex");
const signatureForVerify2 = crypto.createHmac("sha256", invalidSecret).update(message).digest("hex");

console.log("Valid signature matches?", signature === signatureForVerify); // true
console.log("Invalid signature matches?", signature === signatureForVerify2); // false

// ============================================================================
// REFERENCE NOTES: Production Crypto Usage
// ============================================================================

/*
--- METHOD BREAKDOWN ---
- crypto.randomUUID(): Generates a secure v4 UUID. Industry standard for database IDs.
- crypto.randomBytes(n): Generates 'n' raw bytes. Always use .toString('hex') to 
  convert it into a string safe for URLs/Databases. 16 bytes = 128 bits (32 hex chars).
- crypto.createHash(): A one-way mathematical fingerprint. Used for integrity checks.
- crypto.createHmac(): Hash + Secret. Used to verify webhooks and signed data.

--- HASH VS. HMAC ---
- Hash: data -> hash (Anyone can generate this)
- HMAC: data + secret -> signed hash (Only someone with the secret can generate this)

--- PRODUCTION WARNINGS 👈 ---
1. NEVER use crypto.createHash() for passwords. Hackers can use "Rainbow Tables" 
   to reverse simple hashes. Use bcrypt or argon2 for passwords.
2. Secrets (HMAC keys, API keys) must be long, random strings. NEVER hardcode 
   them in production; use process.env. 32 to 64 characters is highly secure.
*/ 