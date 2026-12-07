import { Router } from "express";
import { prisma } from "../lib/prisma";

const router = Router();

// GET /api/experience -> reads work & education timeline from PostgreSQL
router.get("/", async (_req, res, next) => {
  try {
    const experience = await prisma.experience.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });
    res.json({ experience });
  } catch (err) {
    next(err);
  }
});

export default router;
