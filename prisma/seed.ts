import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const REAL_PROJECTS = [
  {
    slug: "lumacam",
    title: "LumaCam",
    subtitle: "18-Module Native Android Camera & Computational Imaging App",
    description:
      "100% on-device native Android camera app with DSLR manual RAW/DNG controls, Night/HDR/Portrait computational pipelines, 4K GPU video recording, 3D LUTs, and built-in photo/video editors.",
    architecture:
      "Jetpack Compose UI -> 18 Gradle Modules (Camera2 + CameraX + OpenGL ES 3.0 + OpenCV + MediaPipe + Media3) -> Zero-Internet On-Device Storage",
    impact: "18 Modules · APK Release · 100% On-Device",
    stack: ["Kotlin", "Jetpack Compose", "Camera2", "OpenGL ES 3.0", "OpenCV", "MediaPipe"],
    githubUrl: "https://github.com/mosarrofcodes/LumaCam",
    liveUrl: "https://github.com/mosarrofcodes/LumaCam/releases/latest",
    sortOrder: 1,
  },
  {
    slug: "clickcart-ecommerce",
    title: "ClickCart",
    subtitle: "Full-Stack E-Commerce Platform",
    description:
      "Production-grade e-commerce web app with NextAuth v5 authentication, Zustand cart state, Cloudinary media uploads, Resend emails, and Jest + Playwright E2E tests.",
    architecture:
      "Next.js 16 + React 19 + Zustand -> Server Actions / API (Zod + NextAuth v5) -> Prisma ORM + Database + Cloudinary",
    impact: "Live at clickcarts.me · Jest + Playwright",
    stack: ["Next.js", "TypeScript", "Prisma", "NextAuth", "Zustand", "Zod"],
    githubUrl: "https://github.com/mosarrofcodes/clickcart-ecommerce",
    liveUrl: "https://www.clickcarts.me/",
    sortOrder: 2,
  },
  {
    slug: "resumepilot",
    title: "ResumePilot",
    subtitle: "Web & Electron Desktop Resume Builder + Analyzer",
    description:
      "Full-stack resume builder & analyzer combining a React 19 + Vite web app and a sandboxed Electron desktop app with OS-secured token storage, PDF/DOCX parsing, and PDF export.",
    architecture:
      "React 19 + Vite / Sandboxed Electron Shell -> Express 5 REST API (JWT + Helmet + pdf-parse + mammoth) -> MySQL 8",
    impact: "Web + Electron Desktop · Express 5 + MySQL",
    stack: ["React", "Electron", "Express.js", "MySQL", "JWT", "Tailwind CSS"],
    githubUrl: "https://github.com/mosarrofcodes/ResumePilotMaker-Frontend",
    liveUrl: "https://github.com/mosarrofcodes/ResumePilotMaker-backend",
    sortOrder: 3,
  },
  {
    slug: "fullstack-cse-portfolio",
    title: "CSE Portfolio Platform",
    subtitle: "Decoupled Next.js + Express + PostgreSQL System",
    description:
      "Custom full-stack developer portfolio featuring a separate Express 5 REST API, Prisma ORM on Neon PostgreSQL, Zod validation, JWT HttpOnly cookie admin CRUD, and a Ctrl+K command bar.",
    architecture:
      "Next.js 16 Frontend -> Express 5 REST API (CORS + Helmet + Zod + JWT) -> Prisma ORM -> Neon PostgreSQL",
    impact: "JWT HttpOnly · Full CRUD · ⌘K",
    stack: ["Next.js", "Express.js", "PostgreSQL", "Prisma", "Framer Motion"],
    githubUrl: "https://github.com/mosarrofcodes/portfolio-backend",
    liveUrl: "https://github.com/mosarrofcodes/portfolio-frontend",
    sortOrder: 4,
  },
  {
    slug: "fedxai-ids",
    title: "FedXAI-IDS",
    subtitle: "Federated Explainable AI Intrusion Detection System",
    description:
      "Privacy-preserving IoT Intrusion Detection research combining CNN-LSTM deep learning, Secure Aggregation (SecAgg), and SHAP explainability on the CICIoT2023 dataset.",
    architecture:
      "CICIoT2023 Dataset -> Federated Clients (CNN-LSTM) -> Secure Aggregation -> SHAP Feature Explainability",
    impact: "CICIoT2023 · CNN-LSTM + SHAP",
    stack: ["Python", "CNN-LSTM", "Federated Learning", "SHAP", "Cyber Security"],
    githubUrl: "https://github.com/mosarrofcodes/encryption_test",
    liveUrl: null,
    sortOrder: 5,
  },
];

const REAL_EXPERIENCE = [
  {
    org: "Full-Stack Web, Desktop & Android Engineering",
    role: "Independent Software Engineer · Dhaka, Bangladesh",
    description:
      "Built 5 end-to-end systems spanning Next.js + Prisma e-commerce (ClickCart), React + Electron + Express/MySQL desktop apps (ResumePilot), decoupled PostgreSQL APIs, and an 18-module Kotlin/OpenGL native Android camera app (LumaCam).",
    dateRange: "2024 — Present",
    sortOrder: 1,
  },
  {
    org: "Hajee Mohammad Danesh Science and Technology University (HSTU)",
    role: "B.Sc. in Computer Science & Engineering (CSE)",
    description:
      "Studying core CS fundamentals (Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks) and researching privacy-preserving Federated Explainable AI Intrusion Detection Systems (FedXAI-IDS).",
    dateRange: "CSE Undergraduate",
    sortOrder: 2,
  },
];

const REAL_NOTES = [
  {
    slug: "how-frontend-express-postgres-talk",
    title: "How Next.js, Express.js, and PostgreSQL Communicate End-to-End",
    excerpt:
      "A clear breakdown of HTTP requests, CORS headers, Prisma queries, and structured JSON responses.",
    content:
      "Every full-stack request follows one clean pipeline: Next.js sends an HTTP request using fetch() to Express. Express checks CORS to confirm the request came from an allowed origin, validates data with Zod, executes a Prisma query against PostgreSQL, and sends back JSON with an HTTP status code like 200 OK or 201 Created.",
    readTime: "5 min read",
  },
  {
    slug: "federated-xai-intrusion-detection",
    title: "Combining Federated Learning, CNN-LSTM & SHAP for IoT Security",
    excerpt:
      "Why Secure Aggregation keeps client data private while SHAP explains which network features triggered an intrusion alert.",
    content:
      "Traditional centralized IDS models require collecting raw network traffic in one place. Using Federated Learning with Secure Aggregation lets IoT nodes train a shared CNN-LSTM model without sharing raw traffic, while SHAP feature importance reveals why attacks in CICIoT2023 were flagged.",
    readTime: "6 min read",
  },
  {
    slug: "jwt-httponly-cookie-security",
    title: "Building a Secure Admin Panel with JWT HttpOnly Cookies",
    excerpt:
      "Why HttpOnly cookies protect auth tokens better than localStorage and how Express middleware guards routes.",
    content:
      "Tokens stored in localStorage can be read by any injected JavaScript (XSS). Setting an HttpOnly cookie on login ensures JavaScript cannot read the token, while browsers automatically attach it to credentialed API requests.",
    readTime: "4 min read",
  },
];

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL || "admin@mosarrof.dev";
  const adminPassword = process.env.ADMIN_PASSWORD || "Admin1234!";
  const passwordHash = await bcrypt.hash(adminPassword, 10);

  await prisma.adminUser.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      passwordHash,
      name: "Royhed Mosarrof",
    },
  });

  // Remove outdated rows & upsert all 5 sharp real projects
  await prisma.project.deleteMany({
    where: {
      slug: { in: ["pulseapi", "devtrack", "querylens", "flutter-notes-app"] },
    },
  });

  for (const project of REAL_PROJECTS) {
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: project,
      create: project,
    });
  }

  await prisma.experience.deleteMany();
  await prisma.experience.createMany({ data: REAL_EXPERIENCE });

  for (const note of REAL_NOTES) {
    await prisma.note.upsert({
      where: { slug: note.slug },
      update: note,
      create: note,
    });
  }

  console.log("Seeded 5 sharp real projects + HSTU experience into Neon PostgreSQL.");
}

main()
  .catch((err) => {
    console.error("Seed error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
