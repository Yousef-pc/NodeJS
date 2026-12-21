import type { NextFunction, Request, Response } from "express";
import { logger } from "../lib/logger.js";

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  logger.error({err}, "Unhandled error");

  res.status(500).json({ // 500 = Internal Server Error
    success: false,
    message: "internal server error",
  });
}