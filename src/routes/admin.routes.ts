import { Router } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { requireAdmin } from "../middleware/auth";

const router = Router();

// Every route in this file requires a valid Admin JWT cookie
router.use(requireAdmin);

const createProjectSchema = z.object({
  title: z.string().trim().min(2, "Title too short").max(120),
  subtitle: z.string().trim().min(2, "Subtitle too short").max(180),
  description: z.string().trim().min(10, "Description needs 10+ chars").max(1000),
  architecture: z.string().trim().min(5, "Architecture summary required").max(500),
  impact: z.string().trim().min(2, "Impact metric required").max(120),
  stack: z.array(z.string().trim().min(1)).min(1, "Add at least 1 tech item"),
  githubUrl: z.string().trim().url().optional().or(z.literal("")),
  liveUrl: z.string().trim().url().optional().or(z.literal("")),
});

function toSlug(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "") +
    "-" +
    Date.now().toString().slice(-4)
  );
}

// POST /api/admin/projects -> Create a new project row in PostgreSQL
router.post("/projects", async (req, res, next) => {
  try {
    const data = createProjectSchema.parse(req.body);
    const project = await prisma.project.create({
      data: {
        slug: toSlug(data.title),
        title: data.title,
        subtitle: data.subtitle,
        description: data.description,
        architecture: data.architecture,
        impact: data.impact,
        stack: data.stack,
        githubUrl: data.githubUrl || null,
        liveUrl: data.liveUrl || null,
      },
    });
    res.status(201).json({ project });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/admin/projects/:id -> Delete a project row from PostgreSQL
router.delete("/projects/:id", async (req, res, next) => {
  try {
    const id = String(req.params.id);
    await prisma.project.delete({ where: { id } });
    res.json({ deleted: true, id });
  } catch (err) {
    next(err);
  }
});

// GET /api/admin/messages -> Read all ContactMessage rows
router.get("/messages", async (_req, res, next) => {
  try {
    const messages = await prisma.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
    });
    res.json({ messages });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/admin/messages/:id/read -> Mark a contact message as read
router.patch("/messages/:id/read", async (req, res, next) => {
  try {
    const id = String(req.params.id);
    const message = await prisma.contactMessage.update({
      where: { id },
      data: { read: true },
    });
    res.json({ message });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/admin/messages/:id -> Delete a contact message
router.delete("/messages/:id", async (req, res, next) => {
  try {
    const id = String(req.params.id);
    await prisma.contactMessage.delete({ where: { id } });
    res.json({ deleted: true, id });
  } catch (err) {
    next(err);
  }
});

export default router;
