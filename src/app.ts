import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import healthRoutes from "./routes/health.routes";
import { errorHandler } from "./middleware/error";

const app = express();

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

// 3. Base health-check route (feature routes will be added step-by-step)
app.use("/api/health", healthRoutes);

// 4. Centralized error handler (must stay last)
app.use(errorHandler);

export default app;
