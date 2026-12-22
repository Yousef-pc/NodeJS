// main root file
// this is our entry file which is mandatory for our
// project to run.
// This is where we're gonna run our Express server.
// Express is a framework based on NodeJS which uses built-in
// NodeJS features.

import { createApp } from "./app.js";
import { env } from "./config/env.js";
import { logger } from "./lib/logger.js";

const app = createApp();

app.listen(env.port, () => {
  logger.info(`Server now is running on port http://localhost:${env.port}`);
  
});