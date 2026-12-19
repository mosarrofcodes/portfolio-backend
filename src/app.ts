import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import healthRoutes from "./routes/health.routes";
import projectsRoutes from "./routes/projects.routes";
import experienceRoutes from "./routes/experience.routes";
import notesRoutes from "./routes/notes.routes";
import contactRoutes from "./routes/contact.routes";
import authRoutes from "./routes/auth.routes";
import adminRoutes from "./routes/admin.routes";
import { errorHandler } from "./middleware/error";

const app = express();

// Trust reverse proxy headers (needed on Render / Railway for HTTPS cookies)
app.set("trust proxy", 1);

// 1. Security headers + CORS (allows your Next.js frontend to call this API)
app.use(helmet());
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true
  })
);

// 2. Parse incoming JSON request bodies & cookies
app.use(express.json());
app.use(cookieParser());

// 3. API Routes
app.use("/api/health", healthRoutes);
app.use("/api/projects", projectsRoutes);
app.use("/api/experience", experienceRoutes);
app.use("/api/notes", notesRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);

// 4. Centralized error handler (must stay last)
app.use(errorHandler);

export default app;
