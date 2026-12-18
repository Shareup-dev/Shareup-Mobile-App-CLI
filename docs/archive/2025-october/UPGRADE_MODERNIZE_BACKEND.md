````markdown
# Upgrade: Modernize Backend Integration (Frontend)

This document summarizes the automated modernization tasks applied to the mobile frontend to integrate with the new ShareUpTime backend (https://www.shareuptime.com), while preserving UI/UX.

Date: 2025-10-18
Branch: work was performed on focused branches and the integration changes are available on `dev`.

Summary of changes

- Centralized token storage improvements: `app/auth/tokenStorage.js` (resilient AsyncStorage wrappers)
- Central axios + header handling: `app/services/authAxios.js` and `app/services/authHeader.js` (attach token + 401 handling)
- WebSocket client wrapper: `app/services/websocketClient.js` (socket.io-client v4, reconnect/backoff, polling fallback)
- Notifications context: `app/contexts/NotificationsContext.js` (global bridge `__shareup_notify__`)
- Messages context: `app/contexts/MessagesContext.js` (global bridge `__shareup_new_message__`)
- Authentication wiring: `app/util/ShareupAuthentication.js` (connect/disconnect WS, forward events to contexts)
- App root wrapping: `App.js` (wrapped with `NotificationsProvider` and `MessagesProvider`)
- Activity screen: `app/screens/ActivityScreen.js` (merge live notifications into displayed list)
- Added socket test script: `scripts/socket_test.js` (local WS handshake test using test JWT)
- Documentation: `README.md` updated and this document added under `docs/`.

Design principles

- No UI/UX layout changes. All changes are internal and aimed at improving maintainability and real-time features.
- Minimal, low-risk edits per file. Real-time events are surfaced via React Context (Notifications & Messages) and a small global bridge to avoid heavy prop drilling.
- Centralized HTTP client and token storage reduces duplicate logic and eases future refresh-token implementation.

How to run locally (smoke tests)

1. Start the backend (local clone present in `shareuptime-backend/backend`) on port 4000.
   - cd shareuptime-backend/backend
   - npm install
   - npm run dev

1. From repo root, run the local socket test to verify WS handshake (creates a test JWT signed with the dev secret `shareuptime-secret`) if you are running the backend locally:
   - npm run socket-test-local

1. Start the React Native packager or run on device/emulator as usual:
   - npm start
   - npm run android # or npm run ios

Notes about authentication and WebSocket

- The backend expects a raw JWT in the socket handshake at `handshake.auth.token`. The client sends the raw JWT (no `Bearer` prefix).
- Local dev JWT secret (backend) default: `shareuptime-secret`.

Next steps (recommended)

- Run CI on the branch and fix any linter/test failures reported by remote CI.
- Add optional refresh-token flow for axios interceptors.
- Implement small redux sync in `MessagesScreen` to update chat lists on `new_message` events (non-UI change).

If you cannot push from this environment

- A git bundle was prepared earlier at `/tmp/upgrade_modernize_v2.bundle` (contains branch `upgrade/modernize-backend-integration`). This is optional — the merged changes are available on the `dev` branch in the remote repository.

Contact

- For questions about this upgrade, contact the development lead or open an issue in the repo.

```text

```
````
