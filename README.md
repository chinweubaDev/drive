# Royeli Tours Workspace API

NestJS + Prisma + PostgreSQL backend for a centralized Project & Document Management System tailored for Royeli Tours & Travel.

## Functional modules

- **Authentication & RBAC** (Admin, Manager, Staff)
- **Office management** for multiple branches
- **Project management** with ownership and status tracking
- **Task management** with assignees and progress states
- **Document metadata management** with tags, versioning, and links to projects/offices
- **Search endpoint** for document discovery
- **Pagination for listing endpoints**

## Quick start

1. Install dependencies
   ```bash
   npm install
   ```
2. Configure environment
   ```bash
   cp .env.example .env
   ```
3. Generate Prisma client
   ```bash
   npm run prisma:generate
   ```
4. Run migrations
   ```bash
   npm run prisma:migrate -- --name init
   ```
5. Start in development
   ```bash
   npm run start:dev
   ```

All routes are exposed under `api/v1`.

## Core API routes

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/auth/me`
- `GET /api/v1/users`
- `PATCH /api/v1/users/:id/role`
- `POST /api/v1/offices`
- `GET /api/v1/offices?page=1&limit=20&q=kampala`
- `POST /api/v1/projects`
- `GET /api/v1/projects?page=1&limit=20&q=tour`
- `POST /api/v1/tasks`
- `GET /api/v1/tasks/project/:projectId`
- `POST /api/v1/documents`
- `GET /api/v1/documents?page=1&limit=20&q=invoice`

## Environment variables

- `DATABASE_URL` (required)
- `JWT_SECRET` (required)
- `PORT` (optional, default 3000)

## Suggested next steps

- Add file storage integration (S3/MinIO/local) behind the `documents` module.
- Add audit logs for all critical actions.
- Add dashboard/reporting endpoints for leadership insights.
- Add e2e tests and OpenAPI docs.
