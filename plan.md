# Student Academic Portal — Implementation Plan

## Approach
Build a small full-stack application with a Vite React client and an Express server. SQLite is initialized and seeded on first start. Express serves the production client build, exposes JSON REST routes, and uses express-session with bcryptjs for authentication. The client uses fetch with cookie credentials and renders student and administrator workflows from the same shell.

## Design
- **Style options:** Swiss academic console (0.07); editorial campus brief (0.06); calm institutional dashboard (0.08).
- **Chosen style:** calm institutional dashboard.
- **Design movement:** contemporary university administration software: quiet surfaces, strong hierarchy, and useful density.
- **Core principles:** clarity first, warm professionalism, visible status, low-friction actions.
- **Color philosophy:** deep navy gives trust and focus; cobalt is the action color; mint and amber reserve attention for positive and important academic states.
- **Layout paradigm:** persistent left rail with a wide content canvas and offset summary band rather than a centered marketing grid.
- **Signature elements:** navy rail, cobalt accent rule, rounded status pills.
- **Interaction philosophy:** direct inline forms, clear success/error feedback, and confirmations for destructive actions.
- **Animation:** restrained page fade and progress-bar transitions only.
- **Typography:** Inter/system sans with compact uppercase labels and large numeric summaries.
- **Brand essence:** a dependable academic command center for students and registrars; calm, precise, human.
- **Brand voice:** concise and supportive. Example: “Your academic picture, in one place.” “Keep records current and decisions clear.”
- **Wordmark:** stacked “SA / Portal” monogram in a rounded square.
- **Signature brand color:** cobalt #3563e9.

## Project structure
- `server/` — Express app, SQLite connection, schema/seed logic, auth middleware, API routes.
- `src/` — React application, API client, auth shell, student/admin views, styles.
- `public/manus-routes.json` — route manifest for Preview.
- `tests/` — lightweight API/integration checks.

## Delivery
Use `npm run dev` for the unified Express/Vite development server and `npm test` for the API checks. Production uses `npm run build` followed by `npm start`.
