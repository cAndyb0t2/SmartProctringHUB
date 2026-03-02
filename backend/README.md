# Smart Proctoring Backend (Express)

Lightweight backend for the Smart Proctoring System. Supports JWT auth,
bulk CSV student uploads, and (optionally) Google Sheets as the primary
user store. When Google Sheets is not configured the server falls back to
local JSON storage at `data/users.json` (development only).

## Quick Start (development)

1. Copy env template and edit values:

```powershell
cd D:\VAC\backend
cp .env.example .env
# Edit .env and set at least JWT_SECRET
```

2. Install dependencies and start server:

```powershell
npm install
npm run dev   # uses nodemon, listens on PORT (default 5000)
```

3. Health check:

```powershell
Invoke-RestMethod -Uri http://localhost:5000/api/health
# or curl http://localhost:5000/api/health
```

## Environment Variables (.env)

Minimum required for basic operation:
- `JWT_SECRET` — secure random string for signing tokens
- `PORT` — server port (default 5000)
- `COLLEGE_EMAIL_DOMAIN` — allowed college email domain (e.g. skit.org.in)

Optional Google Sheets configuration (preferred for persistence):
- `GOOGLE_SHEET_ID` — spreadsheet ID
- `GOOGLE_SERVICE_ACCOUNT_JSON` — full service account JSON (single-line)
  OR
- `GOOGLE_SERVICE_ACCOUNT_EMAIL` and `GOOGLE_PRIVATE_KEY` (replace newlines with `\n`)

If Google Sheets env vars are not provided the server will use `data/users.json`.

## Google Sheets setup (summary)

1. Create a Google Cloud service account and download the JSON key.
2. Create a Google Sheet and copy its ID (from the URL).
3. Within the sheet, create three tabs named `Students`, `Proctors`, and `Admins`.
   Each tab should use the headers:
   `name,email,password,role,isActive,createdAt`.
   The server will automatically create these tabs if they do not exist.
4. Share the sheet with the service account email (Editor permission).
5. Set `GOOGLE_SHEET_ID` and provide credentials via `GOOGLE_SERVICE_ACCOUNT_JSON` or
   `GOOGLE_SERVICE_ACCOUNT_EMAIL` + `GOOGLE_PRIVATE_KEY` in `.env`.
6. Restart the backend.

Detailed steps and troubleshooting: see `SHEETS_SETUP.md`.

## Using the API

- `POST /api/auth/register` — register (students only by default)
- `POST /api/auth/login` — login (returns JWT)
- `GET /api/auth/verify` — verify token
- `GET /api/auth/me` — get current user
- `POST /api/upload/students` — admin-only CSV upload (form field `file`)

### Example: register (curl)

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test.user@skit.org.in","password":"password123","confirmPassword":"password123"}'
```

### Example: upload CSV (admin)

```bash
TOKEN=<ADMIN_JWT>
curl -X POST http://localhost:5000/api/upload/students \
  -H "Authorization: Bearer $TOKEN" \
  -F "file=@/full/path/to/students.csv;type=text/csv"
```

## Local fallback and admin

- To test uploads without Sheets, use the local fallback (the server will
  automatically switch to file storage if Sheets is not configured).
- To make a user an admin when using file fallback, edit `data/users.json` and
  set the user's `role` to `admin`.

## Utilities

- `scripts/hash_users.js` — hashes plaintext passwords in `data/users.json`.
- `scripts/test_login.js` — local checks for `userService` lookup/verify.

## Important notes

- This backend is intended for demonstration and prototyping. If you
  deploy it to production, replace local fallback storage with a proper
  database and secure credentials using your deployment environment's
  secret management.

---

If you want, I can now:
- Walk through creating a Google service account and populating `.env`, or
- Add a `README` at the repo root describing frontend+backend run steps.
