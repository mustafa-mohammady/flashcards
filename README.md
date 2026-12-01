# Flashcards

A flashcard app: log in with GitHub and manage your own cards (question on the front, answer on the back), and mark cards as "known" while practicing.

Two separate projects in one repository:

- `backend/`: Node.js, Express 5, TypeScript, mongoose (MongoDB), Better Auth
- `frontend/`: React, Vite, TypeScript, Tailwind CSS, SWR

## Setup

1. Copy `backend/.env.example` to `backend/.env` and fill in the values.
2. Install the dependencies in both projects:

```bash
cd backend && npm install
cd ../frontend && npm install
```

## Start

Use two terminals:

```bash
# Terminal 1: backend on http://localhost:3001
cd backend
npm run dev
```

```bash
# Terminal 2: frontend on http://localhost:5173
cd frontend
npm run dev
```

Open http://localhost:5173. Vite forwards every `/api` request to the backend.

## Tests

```bash
cd backend && npm test
cd frontend && npm test
```
