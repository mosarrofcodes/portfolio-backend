import { Router } from "express";
import { prisma } from "../lib/prisma";

const router = Router();

// GET /api/notes -> reads published engineering articles from PostgreSQL
router.get("/", async (_req, res, next) => {
  try {
    const notes = await prisma.note.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
    });
    res.json({ notes });
  } catch (err) {
    next(err);
  }
});

export default router;
