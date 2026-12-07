import { Router } from "express";
import { prisma } from "../lib/prisma";

const router = Router();

// GET /api/projects -> reads all projects from PostgreSQL sorted by sortOrder
router.get("/", async (_req, res, next) => {
  try {
    const projects = await prisma.project.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });
    res.json({ projects });
  } catch (err) {
    next(err);
  }
});

export default router;
