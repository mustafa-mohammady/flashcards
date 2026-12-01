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

## API

All errors have the shape `{ "error": "message" }`. A card looks like this (without `_id`, `__v` and the owner):

```json
{
  "id": "6740c1f0a1b2c3d4e5f60718",
  "question": "What does CORS stand for?",
  "answer": "Cross-Origin Resource Sharing",
  "topic": "web",
  "known": false
}
```

| Route | Request body | Success | Errors |
| --- | --- | --- | --- |
| `GET /api/health` | | 200 `{ "status": "ok" }` | |
| `GET /api/me` | | 200 the user | 401 not logged in |
| `GET /api/cards` | | 200 array of your cards | 400 invalid filter, 401 |
| `POST /api/cards` | `{ question, answer, topic? }` | 201 the new card, `known` is false | 400 invalid, 401 |
| `PUT /api/cards/:id` | `{ question, answer, topic, known }` | 200 the updated card | 400 invalid, 401, 404 |
| `DELETE /api/cards/:id` | | 204 without body | 401, 404 |

### Filters for `GET /api/cards`

Both are optional and can be combined, for example `GET /api/cards?known=false&topic=web`.

| Query parameter | Values | Meaning |
| --- | --- | --- |
| `known` | `true` or `false` | only known / only not known cards. Any other value answers 400 |
| `topic` | text, e.g. `web` | only cards with exactly this topic. Empty means all topics |

The login routes (`/api/auth/...`: GitHub login, callback, logout) come from Better Auth.

## Tests

```bash
cd backend && npm test
cd frontend && npm test
```

### End-to-end test (Playwright)

A real browser (your installed Google Chrome) goes through the main flow: add a card, mark it as known, delete it.

1. Copy `frontend/.env.e2e.example` to `frontend/.env.e2e` and use the same `MONGODB_URI` and `BETTER_AUTH_SECRET` as in `backend/.env`.
2. Run:

```bash
cd frontend && npm run test:e2e
```

Playwright starts the backend and the frontend if they are not running yet. The test needs a logged-in user, but it does not use the GitHub login: `e2e/global-setup.ts` creates a test user and a session with Better Auth and gives the browser the session cookie. This exists only in the test setup, not in the app. `e2e/global-teardown.ts` deletes the test user and their cards afterwards.

