# ShareUpTime Backend (minimal scaffold)

This folder contains a minimal NestJS + Prisma scaffold to serve as a starting point for the new ShareUpTime backend.

Quick start (Docker):

1. Copy `.env.example` to `.env` and edit if needed.
2. Run docker-compose:

```bash
cd backend
docker-compose up --build
```

The backend will start in dev mode on port 4000 and a Postgres container will be available.

Prisma:

After containers are up, inside the `backend` container or locally run:

```bash
npm ci
npm run prisma:generate
npm run prisma:migrate
```

This is a minimal scaffold. Implement authentication, models, services and routes per the architecture plan in SHAREUP_BACKEND_PLAN.md.
