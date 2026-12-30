# Paramedic Learnings

A knowledge platform for ambulance personnel: capture and improve operational guidance ("topics") with AI-assisted analysis and human approval.

> **Course project** — This repository is the empty starting point for a one-day agentic development course. The infrastructure (Next.js, Drizzle, Postgres, Tailwind, Zod) is wired up; the domain is yours to build. See [docs/user-stories.md](docs/user-stories.md) for the backlog.

## Getting Started

### Prerequisites

- Node.js 22.13+ (24 LTS recommended)
- PostgreSQL — or Docker (the repo includes `docker-compose.yml` for a local Postgres on port 15432)

### Setup

```bash
# Start Postgres (skip if you run PostgreSQL locally yourself)
docker compose up -d

# Install dependencies
npm install

# Set up environment
cp .env.example .env.local
# Edit .env.local with your DATABASE_URL if you're not using the included Docker setup

# Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Tests

```bash
# Run all tests once
npm test

# Run one file
npm test -- src/app/page.test.tsx
```

The tests need `npm install`, but no database, dev server or `.env.local`. They use no fixed port, so you can run them in several worktrees at once. Run `npm install` in each worktree first.

Put a test next to the code it covers and end its name with `.test.ts` or `.test.tsx`. See [src/app/page.test.tsx](src/app/page.test.tsx) for an example.

## Where to Start

The backlog is in [docs/user-stories.md](docs/user-stories.md). Begin with **Story 1: Create a topic manually**, then do Story 2 and Story 5. Those three are the core for the day, and Story 3 is a bonus.

Once you define your first table in `src/db/schema.ts`, generate and apply the migration:

```bash
npx drizzle-kit generate
npx drizzle-kit migrate
```

## Tech Stack

- Next.js (App Router) + TypeScript
- React + Tailwind CSS
- PostgreSQL + Drizzle ORM
- Zod for validation
- Vitest + Testing Library for tests
