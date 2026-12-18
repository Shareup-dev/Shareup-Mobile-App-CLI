# Integration Smoke Tests

This document explains the local integration smoke test for auth + profile endpoints.

Files

- `scripts/integration/auth_profile_smoke.js` — simple Node script that logs in with a test account and fetches the current user's profile.

How to run

1. Copy `.env.example` to `.env` and set these environment variables:

````text
API_URL=<https://www.shareuptime.com>
TEST_EMAIL=<y<ou@example.co>m>
TEST_PASSWORD=secret

```text

1. Install dependencies if you haven't already:

```bash
npm ci
npm install dotenv axios --no-save

```text

1. Run the script:

```bash
node scripts/integration/auth_profile_smoke.js

```text

Security and safety
- Use a dedicated test account when running this script. Do not run it with admin credentials or production user accounts with sensitive data.
- The script is read-only for profile fetching but will perform a login; it will not create or modify user data.

This script is intentionally excluded from CI. Run it manually when you want to validate an endpoint against the configured `API_URL`.

Backend reference
-----------------

This frontend is intended to work with the ShareUpTime backend documented at:

<https://github.com/Shareup-dev/shareuptime-social-media/blob/main/backend/README.md>

Status note: the modernization work integrating the frontend with the backend has been merged into the `dev` branch. Use `dev` for the latest integration-ready code.

Verification checklist (what we checked)
- Auth: frontend `app/services/authService.js` uses `authAxios` which posts to `/auth/login` and `/auth/verify` — backend exposes `authRoutes` with JWT-based auth.
- Users: frontend `app/services/userService.js` calls `/users/*` endpoints; backend includes `userRoutes` and profile endpoints (e.g., `/users/me`).
- Posts: frontend `app/services/postService.js` calls `/posts` endpoints; backend has `postRoutes` with CRUD and media upload support.
- WebSocket: frontend `app/services/websocketClient.js` uses `settings.apiUrl` converted to ws/wss and connects to the backend default socket endpoint; backend README documents Socket.IO on the same host.

If any of the above mappings are out of date, update `app/services/*` to match the backend route paths or patch the backend route aliases.

````
