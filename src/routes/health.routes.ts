import { Router } from "express";
import { prisma } from "../lib/prisma";

const router = Router();

// GET /api/health -> verifies Express is running AND PostgreSQL accepts queries
router.get("/", async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.status(200).json({
      status: "ok",
      database: "connected",
      timestamp: new Date().toISOString()
    });
  } catch {
    res.status(503).json({
      status: "degraded",
      database: "disconnected",
      timestamp: new Date().toISOString()
    });
  }
});

export default router;
