import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

export interface AuthPayload {
  userId: string;
  email: string;
}

export interface AuthenticatedRequest extends Request {
  admin?: AuthPayload;
}

export const AUTH_COOKIE_NAME = "portfolio_admin_token";

export function getJwtSecret(): string {
  return process.env.JWT_SECRET || "dev-secret-change-in-production";
}

// Middleware: checks the HttpOnly JWT cookie before allowing access to /api/admin/*
export function requireAdmin(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
  const token = req.cookies?.[AUTH_COOKIE_NAME];
  if (!token) {
    res.status(401).json({ error: "Unauthorized: please log in." });
    return;
  }

  try {
    const decoded = jwt.verify(token, getJwtSecret()) as AuthPayload;
    req.admin = decoded;
    next();
  } catch {
    res.status(401).json({ error: "Unauthorized: invalid or expired token." });
  }
}
