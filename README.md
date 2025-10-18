# ShareUp Mobile App (Frontend)

This repository contains the ShareUp mobile frontend and a cloned backend for local testing.

Overview
- Frontend: React Native app in the repo root and `app/` folder.
- Backend (cloned for local testing): `shareuptime-backend/backend` (TypeScript/Express + Socket.IO).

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
- This branch: `upgrade/modernize-backend-integration` — work in progress; contains websocket client and auth improvements.

Next steps
- Stabilize the WebSocket connection in dev (investigate `websocket error` and adjust server/client transports if needed).
- Add Redux integration for real-time notifications/messages without changing UI.
- Add docs and smoke tests for the team.

If you want me to continue, tell me whether you'd like me to (A) debug the backend locally and fix the websocket connect issue now, or (B) continue implementing frontend refactors and Redux integration so the app is ready once the backend accepts connections.
