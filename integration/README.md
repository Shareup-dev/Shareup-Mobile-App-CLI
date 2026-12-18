# Integration artifacts

This PR groups and documents integration artifacts (smoke tests) so reviewers can focus on integration concerns.

See: `scripts/integration/auth_profile_smoke.js` and `docs/INTEGRATION.md`

Backend canonical README:

<https://github.com/Shareup-dev/shareuptime-social-media/blob/main/backend/README.md>

Run instructions:

1. Copy `.env.example` to `.env` and set `TEST_EMAIL` and `TEST_PASSWORD`.
2. Install deps:

````bash
npm ci
npm install dotenv axios --no-save

```text

1. Run the smoke test:

```bash
node scripts/integration/auth_profile_smoke.js

```text

````
