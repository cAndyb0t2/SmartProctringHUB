Google Sheets setup for Smart Proctoring Backend

1) Create a Google Cloud service account
   - Go to https://console.cloud.google.com/iam-admin/serviceaccounts
   - Create a service account (e.g., smart-proctoring-sa)
   - Create and download a JSON key for the service account

2) Prepare your spreadsheet
   - Create a new Google Sheet, name it e.g. "SmartProctoring"
   - Note the sheet ID from the URL: https://docs.google.com/spreadsheets/d/<SHEET_ID>/edit
   - Create three tabs named `Students`, `Proctors`, and `Admins`.  These
     correspond to user roles. Each tab should begin with headers
     `name,email,password,role,isActive,createdAt`.  The backend will auto-create
     any missing sheet; if you prefer a single sheet you can still use
     `Users`, but role-based tabs are recommended for clarity.

3) Share the spreadsheet
   - Share the spreadsheet with the service account email (client_email from the JSON) with Editor access

4) Provide credentials to the backend
   Option A (recommended): set `GOOGLE_SERVICE_ACCOUNT_JSON` in `.env`
     - Open the downloaded JSON and paste it as a single-line JSON string into `.env` as:
       GOOGLE_SERVICE_ACCOUNT_JSON={"type":"service_account",...}
     - Or base64-encode it and set an env var in CI and decode at runtime.

   Option B: set `GOOGLE_SERVICE_ACCOUNT_EMAIL` and `GOOGLE_PRIVATE_KEY`
     - Place the service account email and the private key in `.env`. Replace actual newlines in the key with `\n`.

5) Set `GOOGLE_SHEET_ID` in `.env` to the sheet ID from step 2.

6) Set `JWT_SECRET` in `.env`.

7) Start the backend
   - From the project root:

```bash
cd backend
npm install
npm run dev
```

8) Test
   - Health: GET http://localhost:5000/api/health
   - After registering a user (POST /api/auth/register) a `Users` sheet row will be created.

Notes:
 - If you don't provide Sheets env vars the server will still start but Sheets features will log a warning.
 - The server uses the `Users` sheet with header columns: name,email,password,role,isActive,createdAt
 - Passwords are stored hashed using bcrypt.
