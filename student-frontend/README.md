# Student Manager frontend

React + Vite frontend for the Student API.

## Local development

Run the API and frontend locally as described in the repository setup instructions.

## Vercel deployment

Create a separate Vercel project with the root directory set to
`student-frontend`. Set `VITE_API_URL` to the origin of the deployed API, for
example `https://student-api.vercel.app` (no `/api/students` suffix).

The frontend sends API requests to `${VITE_API_URL}/api/students`. If
`VITE_API_URL` is unset, it uses `/api/students` for local proxy-based development.
