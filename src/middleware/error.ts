import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";

// Centralized error handler: formats Zod validation errors and unexpected server errors cleanly
export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof ZodError) {
    res.status(400).json({
      error: "Validation failed",
      details: err.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message
      }))
    });
    return;
  }

  console.error("[API Error]", err);
  res.status(500).json({ error: "Internal server error" });
}
