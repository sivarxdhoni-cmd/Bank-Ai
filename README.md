# BANK AI
**Connecting People. Empowering Protection.**

A life insurance intelligence prototype for the SBI Life IdeationX 3.0 challenge.
It is not an official SBI Life product, has no SBI Life integration and is not IRDAI approved.

## Requirements
- Node.js 22.12 or newer
- Python 3.11 or newer (tested on 3.13)

## Run it (two terminals)

Backend:

    cd backend
    python3 -m venv .venv
    source .venv/bin/activate          # Windows: .venv\Scripts\activate
    pip install -r requirements.txt
    cp .env.example .env               # Windows: copy .env.example .env
    uvicorn app.main:app --reload --port 8000

Frontend:

    cd frontend
    npm install
    cp .env.example .env               # Windows: copy .env.example .env
    npm run dev

| What | URL |
|---|---|
| App | http://localhost:5173 |
| Health check | http://localhost:8000/api/health |
| Module list | http://localhost:8000/api/modules |
| API docs | http://localhost:8000/docs |

## Checks

    cd backend && pytest
    cd frontend && npm run typecheck && npm run build

## Firebase setup (optional in Phase 1)
Without it the app runs in **local demo mode**: the dashboard is open, sign-in forms are disabled, nothing is saved.

1. Create a project at https://console.firebase.google.com and add a Web app.
2. Authentication > Sign-in method: enable Email/Password.
3. Create a Firestore database in production mode.
4. Copy the web config into `frontend/.env` (`VITE_FIREBASE_*`).
5. Publish the rules: `npx firebase-tools deploy --only firestore:rules --project YOUR_PROJECT_ID`
6. Restart `npm run dev`. The dashboard now requires sign-in.

Needs a real project to work: sign-up, login, logout, Firestore.
The sign-in guard is a UI convenience; data protection comes from Firestore rules and, later, backend token checks.

## Deployment (not done yet)
- Frontend: `npm run build`, then Firebase Hosting (`firebase.json`) or Vercel (root `frontend/`).
- Backend: any Python host, started with `uvicorn app.main:app --host 0.0.0.0 --port $PORT`.
- Set `VITE_API_BASE_URL` to the backend URL before building, and `CORS_ORIGINS` to the frontend URL.

## Structure

    BANK-AI/
      frontend/src/   components, context, hooks, layouts, pages, services, styles, types, utils
      backend/app/    api/routes, core, models, schemas, services, utils, main.py
      backend/tests/
      docs/           ARCHITECTURE.md, TESTING.md
      firebase.json, firestore.rules

## Status
Done in Phase 1:
- [x] Monorepo, React + Vite + TypeScript frontend, FastAPI backend
- [x] Branding, landing page, dashboard layout, routes for all nine modules
- [x] Health check and frontend-backend connection
- [x] Error handling, CORS, environment templates
- [x] Firebase initialisation, sign-in screens and Firestore rules (not tested against a real project)
- [x] Five-term plain-language glossary in English and Hindi (static text, not AI)

Pending:
- [ ] Modules 1-6, 8 and 9
- [ ] Dashboard data: profile, assessments, activity
- [ ] LLM integration, RAG, PDF extraction (PyMuPDF to be added then)
- [ ] Charts (Recharts is installed but not used yet)
- [ ] Review of Hindi text by a fluent speaker; other languages
- [ ] Deployment
