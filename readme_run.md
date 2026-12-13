# Student Manager (Frontend)

React + Vite frontend for the Student API. Add, edit, delete and list students.

## Features

- List all students in a table
- Add a student (name, email, age)
- Edit and delete a student (with a delete confirmation)
- Success and error messages from the API (validation errors, duplicate email, etc.)

## Requirements

- Node.js 20.19+ or 22.12+
- The Student API (`student-api`) and its PostgreSQL database

## Folder layout

The frontend expects the API to sit next to it:

```
Exam/
├─ student-api/
└─ student-frontend/
```

## Setup

```bash
npm install
```

## Run

Start the database and the API first, then the frontend.

**Option 1: everything with one command**

```bash
docker start student-pg
npm run start:all
```

This starts the API (`student-api`) and the frontend together. Press `Ctrl + C` once to stop both.

**Option 2: two terminals**

```bash
# terminal 1 (inside student-api)
npm run dev

# terminal 2 (inside student-frontend)
npm run dev
```

Open http://localhost:5173

## Scripts

| Script              | Description                               |
| ------------------- | ----------------------------------------- |
| `npm run dev`       | Start the frontend dev server (port 5173) |
| `npm run start:all` | Start the API and the frontend together   |
| `npm run build`     | Create a production build in `dist/`      |
| `npm run preview`   | Preview the production build              |
| `npm run lint`      | Lint the code                             |

## API connection

All requests go to `/api/students`. In development, Vite forwards `/api` to `http://localhost:5000` (see `vite.config.js`), so no CORS setup is needed. If the API runs on another port, change the proxy target in `vite.config.js`.

## Project structure

```
src/
├─ api/students.js            API calls (fetch)
├─ components/
│  ├─ StudentForm.jsx         add / edit form
│  └─ StudentList.jsx         students table
├─ App.jsx                    state and page layout
├─ index.css                  styles
└─ main.jsx                   entry point
```

## Troubleshooting

| Problem                                                      | Fix                                                                      |
| ------------------------------------------------------------ | ------------------------------------------------------------------------ |
| Red "Request failed (502)" or `ECONNREFUSED` in the terminal | The API is not running. Start it with `npm run dev` inside `student-api` |
| API fails to start                                           | Make sure the database is running: `docker start student-pg`             |
| `EADDRINUSE` / port busy                                     | Another dev server is already running. Stop it with `Ctrl + C`           |
