# AGENTS.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Repository shape
- Monorepo-style layout with two Node projects:
  - `client/`: React + Vite SPA
  - `server/`: Express + MongoDB API
- Start both apps during local development (frontend and backend are separate processes).

## Setup and run commands
Run commands from the project root unless noted.

### Install dependencies
```bash
npm --prefix client install
npm --prefix server install
```

### Start local development
```bash
npm --prefix server run dev
npm --prefix client run dev
```
- Server dev command uses `nodemon`.
- Client dev command runs Vite.

### Production-style run
```bash
npm --prefix client run build
npm --prefix client run preview
npm --prefix server run start
```

### Linting
```bash
npm --prefix client run lint
```
- Only the frontend currently defines a lint script.

### Tests
- There are currently no test scripts in either `client/package.json` or `server/package.json`.
- Single-test command is therefore not available yet in this repository.

## Required environment variables
### Server (`server/`)
- `MONGO_URI`
- `JWT_SECRET`
- `GROQ_API_KEY`
- Optional: `PORT` (defaults to `5000`)

### Client (`client/`)
- `VITE_API_URL` (base URL for backend, used to call `/api/...`)

## High-level architecture
### Frontend architecture (`client/src`)
- App bootstrap in `main.jsx`: wraps app with `BrowserRouter` and `AuthProvider`.
- Route map in `App.jsx`:
  - Public: `/`, `/login`, `/register`
  - Protected: `/dashboard`, `/interview`, `/history`, `/problems`
  - `ProtectedRoute` checks token from `AuthContext`.
- `AuthContext` owns auth state and token persistence in `localStorage`.
- API access pattern is mixed:
  - Axios instance in `api.js` is used for auth (`/auth/login`, `/auth/register`).
  - Direct `fetch` is used for interview/history/stats/hint endpoints, often for stream handling.

### Backend architecture (`server/`)
- Entry point: `index.js`.
  - Configures CORS, JSON parsing, and trust proxy.
  - Applies rate limiting specifically on `/api/interview`.
  - Mounts route modules:
    - `/api/auth`
    - `/api/interview`
- DB connection in `config/db.js` uses Mongoose and reads `MONGO_URI`.
- Auth stack:
  - `controllers/authController.js` handles register/login and JWT creation.
  - `middleware/authMiddleware.js` verifies bearer token and attaches `req.user`.
  - `models/User.js` stores username/email/password hash.
- Interview stack:
  - `controllers/interviewController.js` integrates Groq (`llama-3.3-70b-versatile`).
  - `startInterview`, `submitAnswer`, and `getHint` stream responses as Server-Sent Events.
  - `submitAnswer` persists interview records (question, answer, feedback string) to MongoDB.
  - `getHistory` and `getStats` read from `models/Interview.js`.

## Critical data flow to understand before changes
1. User authenticates via `/api/auth/*`; JWT is stored by `AuthContext`.
2. Protected frontend pages send `Authorization: Bearer <token>`.
3. Interview/hint endpoints stream text chunks (`data: ...`) over SSE.
4. Frontend pages manually read `ReadableStream` chunks and assemble full strings.
5. For interview scoring, frontend expects JSON text from the stream and parses it client-side.
6. History/stats parse persisted feedback; non-JSON feedback is tolerated as a fallback.

## Integration notes and gotchas
- Frontend + backend must agree on streaming format (`data: ...` lines and `[DONE]` sentinel).
- `server/index.js` whitelists CORS origins; update this list when adding new frontend origins.
- `client/src/pages/Problems.jsx` currently calls `/api/interview/start` for hints, while backend exposes a dedicated `/api/interview/hint` endpoint used by `components/CodingAssistant.jsx`. Keep this mismatch in mind when touching hint behavior.
