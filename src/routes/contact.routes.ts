import { Router } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";

const router = Router();

// Server-side validation rules (never trust frontend input alone)
const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().trim().email("Please enter a valid email address"),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(2000),
});

// POST /api/contact -> validates body with Zod, saves row into PostgreSQL, returns 201 Created
router.post("/", async (req, res, next) => {
  try {
    const validated = contactSchema.parse(req.body);
    const saved = await prisma.contactMessage.create({ data: validated });

    res.status(201).json({
      message: "Message sent and saved to PostgreSQL.",
      id: saved.id,
    });
  } catch (err) {
    // ZodError is caught by src/middleware/error.ts and turned into 400 Bad Request
    next(err);
  }
});

export default router;
