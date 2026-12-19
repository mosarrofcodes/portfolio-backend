# Portfolio Backend

Type-safe REST API built with **Express 5**, **TypeScript**, **Prisma ORM**, **PostgreSQL (Neon)**, **Zod**, and **JWT HttpOnly Cookie** authentication. Powers [`portfolio-frontend`](https://github.com/mosarrofcodes/portfolio-frontend).

## Architecture

```text
Next.js Frontend -> Express 5 (Helmet + CORS + Zod + JWT Middleware) -> Prisma ORM -> Neon PostgreSQL
```

## API Endpoints

| Method | Route | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Public | Verifies server + PostgreSQL (`SELECT 1`) |
| `GET` | `/api/projects` | Public | Lists portfolio projects ordered by priority |
| `GET` | `/api/experience` | Public | Lists work experience & education |
| `GET` | `/api/notes` | Public | Lists published engineering notes |
| `POST` | `/api/contact` | Public | Zod-validates & saves contact messages |
| `POST` | `/api/auth/login` | Public | Verifies bcrypt hash & sets `HttpOnly` JWT cookie |
| `POST` | `/api/auth/logout` | Public | Clears auth cookie |
| `GET` | `/api/auth/me` | Admin JWT | Returns authenticated admin profile |
| `POST / DELETE` | `/api/admin/projects` | Admin JWT | Create / delete projects |
| `GET / PATCH / DELETE` | `/api/admin/messages` | Admin JWT | Read, mark read, or delete inbox messages |

## Local Setup

```bash
npm install
cp .env.example .env
# Add your PostgreSQL DATABASE_URL and strong JWT_SECRET in .env
npm run db:push
npm run db:generate
npm run db:seed
npm run dev
```

## Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Run dev server with live reload (`tsx watch`) |
| `npm run build` | Compile TypeScript (`src/` -> `dist/`) |
| `npm run start` | Run compiled production server |
| `npm run typecheck` | Type-check without emitting files |
| `npm run db:push` | Sync Prisma schema to PostgreSQL |
| `npm run db:seed` | Seed admin account and initial portfolio data |
| `npm run db:studio` | Open Prisma Studio GUI |
