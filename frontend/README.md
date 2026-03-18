# Incident Logger — Frontend

React + TypeScript frontend for the Incident Logger & Post-Mortem Tracker.

---

## Key Technical Decisions

**React Hook Form + Zod**
All forms are validated with Zod schemas before submission. Validation errors surface inline next to fields. The schema is the single source of truth — same rules apply whether the user submits via button or keyboard. No manual if-checks anywhere.

**TypeScript Strict Mode**
strict: true in tsconfig.json. Every API response is typed. The Incident, PostMortem, and ActionItem types in src/types/ are the contract between frontend and backend — a backend field change will cause a TS error, not a silent runtime bug.

**Status Transition Guard in UI**
The "Mark Resolved" button is disabled until incident.has_postmortem is true. This mirrors the backend rule. Two layers of enforcement: if the UI guard fails, the API returns 422. If the API is called directly without the UI, it still rejects.

**Custom Hooks for Data Fetching**
useIncidents, usePostMortem, useActionItems — each hook owns its loading/error state and exposes a refetch function. Pages stay clean. No data-fetching logic inside components.

**Context + useReducer over Redux**
App state is simple: one notification at a time. Redux would be overkill. AppContext handles global toast notifications with a reducer — predictable, no library needed.

**Axios with Global Error Interceptor**
All API errors pass through one interceptor in api/client.ts. The detail field from every backend error is extracted and surfaced consistently. No per-call error parsing.

**Vite over CRA**
Faster cold starts, native ESM, built-in TypeScript support. Path aliases configured for clean imports.

---

## Stack

| Layer | Choice |
|---|---|
| Framework | React 18 |
| Language | TypeScript 5 (strict) |
| Routing | React Router v6 |
| Forms | React Hook Form + Zod |
| HTTP | Axios |
| Styling | Tailwind CSS |
| Testing | Vitest + React Testing Library |
| Build | Vite |

---

## Run

```bash
npm install
cp .env.example .env
npm run dev
```

## Test

```bash
npm run test
```