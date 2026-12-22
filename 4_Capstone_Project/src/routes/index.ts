// This is where we're gonna combine all of our applications
// routes.

import { Router } from "express";
import { healthRouter } from "./health.routes.js";

export const apiRouter = Router();

apiRouter.use(healthRouter); // we're plugin all routes in one place.