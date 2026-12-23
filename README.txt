IELTS Corner

Run locally with `npm start`, then open http://localhost:4173.

Deploying to Vercel

The site files in the repository root are static assets. Vercel API Functions
live in `api/`:

- `GET /api/today`
- `POST /api/attempts`

In Vercel Project Settings, use the Other framework preset and remove any
custom build command or function entrypoint that points to `app.js`. Leave the
output directory unset so Vercel serves the root site files. Do not configure
`app.js` as a function; it runs in the browser and uses `document`.

Attempt submissions are held in function memory for this prototype and are not
durable across function instances or deployments.
