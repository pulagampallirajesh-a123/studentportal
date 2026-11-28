# Delivery outcomes

## Authentication and access
- Students log in with student ID and password; administrators log in with administrator credentials.
- Passwords are hashed with bcryptjs, never returned by APIs, and sessions use HttpOnly cookies with expiration.
- Student APIs scope records to the authenticated student; administrator routes require the admin role.
- Logout destroys the session and invalid credentials return a useful error.

## Student experience
- The dashboard shows student identity, department/section, semester, attendance, examination results, and recent announcements.
- Profile, marks, attendance, announcements, and semester views are reachable from responsive sidebar navigation.
- Students can update only permitted profile fields and can change their password.
- Marks include subject code/name, internal, external, total, maximum, grade, and result status.
- Attendance includes conducted, attended, missed, percentage, progress bars, and safe zero-class handling.
- Announcements show title, description, publication date, category, and important state.
- Semester details show academic year, semester number, dates, exams, subjects, and status.

## Administration
- Administrators can create, edit, and delete students; manage marks and attendance; publish/edit/delete announcements; manage semesters; and view all records.
- Admin forms validate required fields, email addresses, numeric ranges, date order, uniqueness, and foreign-key relationships.
- Deletions require confirmation and all mutations display success/error feedback.

## Persistence and quality
- SQLite schema uses normalized tables, primary/foreign keys, constraints, and seeded sample data for at least five students, five subjects, two semesters, marks, attendance, and announcements.
- REST APIs use JSON, parameterized SQL, sensible status codes, centralized error handling, and environment configuration.
- The application is responsive for desktop, tablet, and mobile with loading and empty states.
- Automated tests cover health, login, student isolation, calculations, and validation.
