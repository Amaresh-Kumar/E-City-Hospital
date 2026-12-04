# E-City authentication API

Node.js API for patient mobile-OTP sign-in and staff-role verification.
Patient registration cannot assign staff privileges. Staff accounts are
provisioned by an authorized E-City operator through the server-side CLI.

## Local setup

Requirements: Node.js 22+, PostgreSQL, and an MSG91 account with an approved OTP
template.

1. Copy `.env.example` to `.env` and set `DATABASE_URL`, `MSG91_AUTH_KEY`, and
   `MSG91_OTP_TEMPLATE_ID`. Keep the `.env` file private and out of source
   control.
2. Set `DATABASE_SSL=true` when the selected PostgreSQL endpoint requires TLS.
3. Install dependencies and apply the database migration:

   ```sh
   npm ci
   npm run migrate
   ```

4. Start the API:

   ```sh
   npm start
   ```

The liveness endpoint is `GET /health/live`; `GET /health/ready` also checks
database connectivity. The Flutter app requires `API_BASE_URL` to point at this
service.

## Render deployment

Create a PostgreSQL database and a separate Node web service on Render. Set the
web service root directory to `backend`, build command to `npm ci`, and start
command to `npm start`. Configure the following variables in the Render
dashboard (not in source):

- `DATABASE_URL` — the Render PostgreSQL connection string
- `DATABASE_SSL=true` when required by the database connection
- `MSG91_AUTH_KEY` — MSG91 API credential
- `MSG91_OTP_TEMPLATE_ID` — approved OTP template
- `API_ALLOWED_ORIGINS` — comma-separated trusted browser origins
- `NODE_ENV=production`

Apply migrations from a trusted environment that can reach the database using
`npm run migrate`. The API does not run schema changes automatically at startup.
Set the Flutter build's `API_BASE_URL` to the deployed API URL.

## Provision staff access

There is no public admin sign-up or embedded admin password. Provision the
first staff account only from a trusted operator environment with database
access:

```sh
npm run admin:provision -- 9876543210 "Hospital Admin"
```

The staff member signs in with their provisioned mobile number and MSG91 OTP.
If the number already belongs to a patient account, the CLI refuses to elevate
it unless an operator explicitly adds `--promote-existing`. The API checks the
stored role on staff-only requests; hiding a UI element is not the security
control.

## API routes

- `POST /api/auth/patient/signup/request-otp` — `{ "phone": "...", "fullName": "..." }`
- `POST /api/auth/patient/login/request-otp` — `{ "phone": "..." }`
- `POST /api/auth/otp/verify` — `{ "challengeId": "...", "otp": "..." }`
- `GET /api/auth/me` — current authenticated account
- `POST /api/auth/logout` — revoke current session
- `GET /api/admin/me` — staff-only access check

The OTP is verified by MSG91. The app receives a random session token; only its
SHA-256 hash is stored in PostgreSQL. OTP challenges expire, are single-use,
and allow at most five verification attempts. Request endpoints are rate
limited per IP. Patient records and other admin workflows are not implemented
by this authentication API.

Run API unit tests with:

```sh
npm test
```
