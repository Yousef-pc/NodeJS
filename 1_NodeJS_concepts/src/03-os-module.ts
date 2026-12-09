// ============================================================================
// TOPIC: OS Module (System Information)
// ============================================================================

import * as os from "node:os";

function runOsDemo(): void {
  console.log("platform:", os.platform());
  console.log("architecture:", os.arch());
  console.log("os type:", os.type());
  console.log("os release:", os.release());
  console.log("home directory:", os.homedir());
  console.log("temp directory:", os.tmpdir());
  
  const cpus = os.cpus();
  console.log("CPU Cores:", cpus.length);
  
  // Optional chaining (?) used because of noUncheckedIndexedAccess
  if (cpus.length > 0) {
    console.log(cpus[0]?.model, cpus[0]?.speed, cpus[0]?.times);
  }

  console.log("Total Memory (bytes):", os.totalmem(), "Free Memory:", os.freemem());
}

runOsDemo();