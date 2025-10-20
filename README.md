# ShareUp Mobile App (Frontend)

This repository contains the ShareUp mobile frontend and a cloned backend for local testing.

Overview
- Frontend: React Native app in the repo root and `app/` folder.
- Backend (cloned for local testing): `shareuptime-backend/backend` (TypeScript/Express + Socket.IO).

## Modernization Summary

The recent modernization work to integrate the frontend with the ShareUpTime backend at `https://www.shareuptime.com` was applied across focused branches and has been merged into the `dev` branch. See `docs/UPGRADE_MODERNIZE_BACKEND.md` for a change log and developer instructions.

If you are reviewing this repository, the main changes are:

- WebSocket client and real-time hooks (Notifications & Messages)
- Centralized axios/token handling
- Small service layer improvements and resilience fixes
- Smoke test script for local WebSocket handshake

Backend integration
-------------------

This frontend has been wired to the ShareUpTime backend. The canonical backend README is available here:

https://github.com/Shareup-dev/shareuptime-social-media/blob/main/backend/README.md

The integration artifacts (smoke tests and verification notes) are in `docs/INTEGRATION.md` and `scripts/integration/`.


Where to find things (quick):
- `app/` — mobile app source (screens, components, hooks, services).
- `app/services/` — centralized HTTP clients and service wrappers (`authAxios.js`, service modules).
- `app/api/` — lightweight API client helpers used by some modules.
- `app/config/` — runtime settings and environment wiring (`settings.js`).
- `__tests__/` — jest unit and snapshot tests.
- `.github/workflows/ci.yml` — CI pipeline (lint + test).
- `docs/` — onboarding, setup and architecture notes.


CI Status: ![CI](https://github.com/Shareup-dev/Shareup-Mobile-App-CLI/actions/workflows/ci.yml/badge.svg)

Docs
- Setup: `docs/SETUP.md`
- Testing: `docs/TESTING.md`
- Architecture: `docs/ARCHITECTURE.md`

# How to get the latest integration-ready code

The modernization work has been merged into the `dev` branch. To get the latest code that includes the backend integration changes, fetch and check out `dev`:

```bash
git fetch origin dev
git checkout dev
git pull origin dev
```

If you have an offline bundle provided earlier, it is optional — prefer `dev` from the remote as the canonical source.

Quick start (frontend)
1. Install dependencies:

```bash
npm install
```

2. Start Metro and launch the app (Android/iOS) using the standard React Native commands:

```bash
npm run start
npm run android
npm run ios
```

Backend (local testing)
1. Change to the backend folder and install dependencies:

```bash
cd shareuptime-backend/backend
npm install --legacy-peer-deps
```

2. Start the backend in development mode (ts-node-dev):

```bash
npm run dev
```

Notes:
- The backend uses port 4000 by default. The WebSocket server expects a raw JWT in the socket handshake (handshake.auth.token) and verifies it with the configured JWT secret (`JWT_SECRET` env var). For local development the default secret in the backend code is `shareuptime-secret`.

Socket test (quick local check)
A simple socket test script is available at `scripts/socket_test.js` that constructs a local JWT (signed with `shareuptime-secret` by default) and tries to connect to `http://localhost:4000`.

Run it from the repo root:

```bash
node scripts/socket_test.js
```

If the client connects, you'll see `CLIENT: connected <socketId>`; otherwise you'll receive a `connect_error` with details.

What I changed
- Small robustness improvements to token storage (safe changes preserving UI/UX).
- Added `scripts/socket_test.js` for local socket testing.
- Integration status: modernization work was performed on focused branches and the relevant changes are now available on `dev` (includes websocket client and auth improvements).

Next steps
- Stabilize the WebSocket connection in dev (investigate `websocket error` and adjust server/client transports if needed).
- Add Redux integration for real-time notifications/messages without changing UI.
- Keep CI green: fix test/lint failures per PR.

If you want me to continue, tell me whether you'd like me to (A) debug the backend locally and fix the websocket connect issue now, or (B) continue implementing frontend refactors and Redux integration so the app is ready once the backend accepts connections.
