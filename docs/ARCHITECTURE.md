# Architecture

    Browser (React + Vite)
      |-- REST --> FastAPI (/api)      health, module registry; later: AI, PDF, calculator
      |-- SDK  --> Firebase Auth / Firestore   (only when configured)
    FastAPI --> LLM provider + RAG index       (later phases; keys stay server-side)

- Module list: `frontend/src/utils/modules.ts` and `backend/app/services/module_registry.py`.
  A test fails if their slugs differ.
- Adding a module: a router in `backend/app/api/routes/`, logic in `services/`, types in `schemas/`;
  a page in `frontend/src/pages/`, calls in `services/api.ts`, and a route in `App.tsx`.
- Data: nothing personal is stored in Phase 1 beyond the Firebase Auth email when sign-in is enabled.
  `firestore.rules` limits each user to `users/{uid}`.

## Before later phases
- Backend endpoints that handle user data must verify the Firebase ID token.
- PDF uploads need consent, size and type limits, and deletion.
- AI answers need retrieved sources and a clear "not financial advice" limit.
