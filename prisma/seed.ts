import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const STARTER_PROJECTS = [
  {
    slug: "pulseapi",
    title: "PulseAPI",
    subtitle: "Distributed API Rate Limiter & Traffic Analytics",
    description:
      "Sliding-window rate limiter middleware with live request analytics and PostgreSQL audit logging.",
    architecture:
      "Next.js Dashboard -> Express Sliding-Window Middleware -> PostgreSQL Audit Logs (Prisma)",
    impact: "10k req/min · <15ms overhead",
    stack: ["Next.js", "TypeScript", "Express.js", "PostgreSQL", "Prisma"],
    githubUrl: "https://github.com/mosarrofcodes",
    liveUrl: "https://github.com/mosarrofcodes",
    sortOrder: 1,
  },
  {
    slug: "devtrack",
    title: "DevTrack",
    subtitle: "Role-Based Sprint & Engineering Issue Manager",
    description:
      "Fast issue tracker with JWT HttpOnly cookie auth, Zod validation, and normalized SQL tables.",
    architecture:
      "Next.js App Router -> Express REST API (JWT + Zod) -> Normalized PostgreSQL Schema",
    impact: "JWT RBAC · Sub-100ms API",
    stack: ["React", "Next.js", "Express.js", "Zod", "PostgreSQL"],
    githubUrl: "https://github.com/mosarrofcodes",
    liveUrl: "https://github.com/mosarrofcodes",
    sortOrder: 2,
  },
  {
    slug: "querylens",
    title: "QueryLens",
    subtitle: "PostgreSQL EXPLAIN Plan & Index Visualizer",
    description:
      "Developer utility that parses SQL execution plans and highlights slow sequential scans visually.",
    architecture:
      "Next.js Interactive Visualizer -> Node.js SQL Plan Parser -> Sandbox PostgreSQL",
    impact: "480ms -> 12ms Index Tuning",
    stack: ["TypeScript", "Next.js", "Framer Motion", "PostgreSQL"],
    githubUrl: "https://github.com/mosarrofcodes",
    liveUrl: "https://github.com/mosarrofcodes",
    sortOrder: 3,
  },
];

const STARTER_EXPERIENCE = [
  {
    org: "Independent & Open Source",
    role: "Full-Stack Software Engineer",
    description:
      "Built end-to-end TypeScript web applications connecting Next.js App Router frontends with Express REST APIs, Zod validation, and PostgreSQL databases.",
    dateRange: "2025 — Present",
    sortOrder: 1,
  },
  {
    org: "Computer Science & Engineering",
    role: "B.Sc. in CSE",
    description:
      "Focused on Data Structures & Algorithms, Database Management Systems (DBMS), Operating Systems, Computer Networks, and Software Engineering.",
    dateRange: "2022 — 2026",
    sortOrder: 2,
  },
];

const STARTER_NOTES = [
  {
    slug: "how-frontend-express-postgres-talk",
    title: "How Next.js, Express.js, and PostgreSQL Communicate End-to-End",
    excerpt:
      "A clear breakdown of HTTP requests, CORS headers, Prisma queries, and structured JSON responses.",
    content:
      "Every full-stack request follows one clean pipeline: Next.js sends an HTTP request using fetch() to Express on port 5000. Express checks CORS to confirm the request came from an allowed origin, executes a Prisma query against PostgreSQL, and sends back JSON with an HTTP status code like 200 OK.",
    readTime: "5 min read",
  },
  {
    slug: "postgresql-btree-indexing",
    title: "Indexing in PostgreSQL: Turning a 480ms Query into 12ms",
    excerpt:
      "Reading EXPLAIN ANALYZE output, adding targeted B-Tree indexes, and avoiding slow full-table scans.",
    content:
      "Without an index, PostgreSQL reads every single row (Sequential Scan). Adding a B-Tree index on columns you filter or sort by lets PostgreSQL jump directly to matching rows in logarithmic time.",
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
  for (const project of STARTER_PROJECTS) {
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: project,
      create: project,
    });
  }

  const expCount = await prisma.experience.count();
  if (expCount === 0) {
    await prisma.experience.createMany({ data: STARTER_EXPERIENCE });
  }

  for (const note of STARTER_NOTES) {
    await prisma.note.upsert({
      where: { slug: note.slug },
      update: note,
      create: note,
    });
  }

  console.log("Seeded Projects, Experience, and Notes into PostgreSQL.");
}

main()
  .catch((err) => {
    console.error("Seed error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
