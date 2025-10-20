# Integration Smoke Tests

This document explains the local integration smoke test for auth + profile endpoints.

Files
- `scripts/integration/auth_profile_smoke.js` — simple Node script that logs in with a test account and fetches the current user's profile.

How to run
1. Copy `.env.example` to `.env` and set these environment variables:

```
API_URL=https://www.shareuptime.com
TEST_EMAIL=you@example.com
TEST_PASSWORD=secret
```

2. Install dependencies if you haven't already:

```bash
npm ci
npm install dotenv axios --no-save
```

3. Run the script:

```bash
node scripts/integration/auth_profile_smoke.js
```

Security and safety
- Use a dedicated test account when running this script. Do not run it with admin credentials or production user accounts with sensitive data.
- The script is read-only for profile fetching but will perform a login; it will not create or modify user data.

This script is intentionally excluded from CI. Run it manually when you want to validate an endpoint against the configured `API_URL`.
