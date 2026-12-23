# IELTS Farmer

A dependency-light prototype for a self-directed IELTS study workspace.

## Run locally

```powershell
npm start
```

Open `http://localhost:4173` in a browser.

## Included in this slice

- Responsive learner dashboard for desktop and mobile
- Daily practice loop with shadowing, paraphrasing, collocation, and skill launch states
- Local persistence for themes, motion preference, and completed practice reps
- Mock API routes at `/api/health`, `/api/today`, and `/api/attempts`
- Theme Studio with Meadow, Night shift, and Paper room modes
- Accessibility basics: semantic controls, visible focus states, reduced-motion support, and responsive navigation

The API is intentionally in-memory for this prototype. The next backend slice can replace it with PostgreSQL/Supabase while keeping the same route concepts.
