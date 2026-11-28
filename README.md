# Student Academic Portal

A complete, responsive academic records portal built with React + Vite, Node.js + Express, SQLite, `express-session`, and `bcryptjs`. The app includes student self-service pages and a protected administrator workspace for academic record management.

## Project structure

```text
studentportal/
├── server/
│   ├── db.js                 # SQLite schema, constraints, seed data
│   └── index.js              # Express app, sessions, REST API, static serving
├── src/
│   ├── main.jsx              # React screens, navigation, forms, API client
│   └── styles.css            # Responsive academic design system
├── tests/api.test.js         # Automated API/auth/authorization tests
├── public/manus-routes.json  # Managed Preview route manifest
├── data/portal.db            # Created on first server start
├── app.config.ts             # Project logo metadata
├── .env.example              # Local configuration template
├── package.json
├── plan.md
├── TODO.md
└── README.md
```

## Run locally

1. Install Node.js 20.x.
2. Copy `.env.example` to `.env` and set a long random `SESSION_SECRET`.
3. Open PowerShell in the project folder.
4. Install dependencies with `npm install`.
5. Start the complete app with `npm run dev`.
6. Open `http://localhost:3000`.

The first server start creates `data/portal.db`, all normalized tables, the initial administrator, five sample students, five subjects, two semesters, subject marks, attendance records, and announcements. Data persists across server restarts.

For a production-style local run, use `npm start`. Run the automated checks with `npm test`.

## Local demo credentials

These are seeded only for local testing and should be changed before any deployment:

| Role | Username | Password |
|---|---|---|
| Administrator | `admin` | `Admin@123` |
| Student | `STU001` | `Student@123` |
| Student | `STU002` | `Student@123` |
| Student | `STU003` | `Student@123` |
| Student | `STU004` | `Student@123` |
| Student | `STU005` | `Student@123` |

Override the administrator seed with `ADMIN_USERNAME` and `ADMIN_PASSWORD` before the first database initialization. Passwords are stored as bcrypt hashes and are never returned by the API.

## API coverage

The Express API provides authentication and logout, session introspection, student profile and password updates, scoped student dashboard/marks/attendance/announcement/semester reads, and protected administrator routes. Administrators can create/update/delete students, create/update/delete announcements, create/update/delete marks, create/update/delete attendance records, and create/update/delete semesters. Backend validation rejects invalid emails, duplicate student records, marks outside 0–40 internal and 0–60 external, impossible attendance counts, and semester end dates earlier than start dates.

Session cookies are HttpOnly, rolling, and expire after eight hours. Student reads are scoped from the authenticated session rather than URL parameters, while administrator routes require the `admin` role. SQL writes use parameterized statements and foreign keys are enabled.

## Test evidence

`npm test` was executed successfully after the final implementation: **8 tests passed, 0 failed**. The suite covers health, invalid login, student login, required-field validation, student record scoping, administrator route protection, administrator attendance access, and impossible attendance rejection. `npm run build` also completed successfully with a production Vite bundle.

## Feature checklist

| Area | Status |
|---|---|
| Student login, admin login, logout, show/hide password | Implemented |
| Session authentication and role authorization | Implemented |
| Student dashboard/profile/password change | Implemented |
| Subject-wise marks, totals, grade/result calculations | Implemented |
| Attendance percentages, missed classes, progress bars, zero-safe math | Implemented |
| Announcements with category, date, and important state | Implemented |
| Semester dates, exam windows, subjects, status | Implemented |
| Responsive sidebar, top bar, loading, empty, success/error states | Implemented |
| Admin student records | Implemented |
| Admin marks management | Implemented |
| Admin attendance management | Implemented |
| Admin announcements management | Implemented |
| Admin semester management | Implemented |
| SQLite initialization, constraints, and seed data | Implemented |
| Automated tests and production build | Executed successfully |

## Note on production hardening

This project is configured for local development and managed Preview. For public production deployment, set a strong secret, serve over HTTPS, set the session cookie `secure` flag in the production deployment path, and replace the demo credentials. No external database service is required for local operation.
