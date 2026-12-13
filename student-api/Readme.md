# Student API

REST API for managing students. Built with Node.js, Express, PostgreSQL and TypeORM (TypeScript).

## Requirements

- Node.js 20+
- PostgreSQL with an empty database (e.g. `student_db`)

## Setup

1. Install dependencies

```bash
npm install
```

2. Create the environment file (Windows CMD: `copy .env.example .env`)

```bash
cp .env.example .env
```

3. Edit `.env` and set `DATABASE_URL` (and `PORT` if needed)
4. Start the server (the `students` table is created automatically)

```bash
npm run dev
```

## Endpoints

| Method | URL               | Description      |
| ------ | ----------------- | ---------------- |
| POST   | /api/students     | Add a student    |
| GET    | /api/students     | Get all students |
| GET    | /api/students/:id | Get one student  |
| PUT    | /api/students/:id | Update a student |
| DELETE | /api/students/:id | Delete a student |

Student fields: `name`, `email`, `age`.

## Vercel deployment

Create a separate Vercel project with the root directory set to `student-api`.
Add these environment variables to that project:

- `DATABASE_URL`: a reachable hosted PostgreSQL connection string
- `DB_SSL=true` when the database requires TLS
- `FRONTEND_URL`: the deployed frontend origin, such as
  `https://student-management.vercel.app`

Vercel does not use the local `.env` file.

## Folder structure

- `src/config/` environment and database connection
- `src/models/` TypeORM entity (students table)
- `src/controllers/` request logic
- `src/routes/` API endpoints
- `src/middleware/` logger, validation, error handling
