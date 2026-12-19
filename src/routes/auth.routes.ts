import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import {
  AUTH_COOKIE_NAME,
  AuthenticatedRequest,
  getJwtSecret,
  requireAdmin,
} from "../middleware/auth";

const router = Router();

const loginSchema = z.object({
  email: z.string().trim().email("Valid email required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

// POST /api/auth/login -> verifies bcrypt hash, signs JWT, sets HttpOnly cookie
router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = loginSchema.parse(req.body);

    const admin = await prisma.adminUser.findUnique({ where: { email } });
    if (!admin) {
      res.status(401).json({ error: "Invalid email or password" });
      return;
    }

    const isMatch = await bcrypt.compare(password, admin.passwordHash);
    if (!isMatch) {
      res.status(401).json({ error: "Invalid email or password" });
      return;
    }

    const token = jwt.sign(
      { userId: admin.id, email: admin.email },
      getJwtSecret(),
      { expiresIn: "7d" }
    );

    const isProd = process.env.NODE_ENV === "production";
    res.cookie(AUTH_COOKIE_NAME, token, {
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? "none" : "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({
      admin: { id: admin.id, email: admin.email, name: admin.name },
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/auth/logout -> removes the JWT cookie
router.post("/logout", (_req, res) => {
  res.clearCookie(AUTH_COOKIE_NAME);
  res.json({ message: "Logged out" });
});

// GET /api/auth/me -> checks if current cookie session is valid
router.get("/me", requireAdmin, async (req: AuthenticatedRequest, res, next) => {
  try {
    const admin = await prisma.adminUser.findUnique({
      where: { id: req.admin!.userId },
      select: { id: true, email: true, name: true },
    });
    res.json({ admin });
  } catch (err) {
    next(err);
  }
});

export default router;
