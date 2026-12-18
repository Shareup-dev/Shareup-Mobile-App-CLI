## ShareUp Mobile App — Detailed Architecture

Overview

- React Native frontend with core sources under `app/`.
- Central entry points: `index.js` and `App.js`.
- State: Redux Toolkit (slices in `app/redux/`) + React Contexts for real-time features.
- Networking: centralized client `app/services/authAxios.js` using `app/config/settings.js` for `apiUrl` (set to https://shareuptime.com/api).
- WebSockets: `app/services/websocketClient.js` (socket.io-client) used by `app/contexts/MessagesContext.js` and `NotificationsContext.js`.

Project layout (high level)

- `app/` — source: screens, components, services, contexts, redux, util
- `__mocks__/` — Jest mocks for native modules
- `scripts/` — helper scripts (socket_test.js, migration helpers)
- `fastlane/` — Fastlane lanes for Android/iOS release automation
- `.github/workflows/` — CI (lint/test), release, and publish workflows

Key integration points

- Auth flow: `app/util/ShareupAuthentication.js` — token storage, login/logout flows, WS handshake
- API calls: All services should import `app/services/authAxios.js`
- Real-time: `MessagesContext` and `NotificationsContext` subscribe to socket events and bridge to Redux/actions

CI & Release

- `ci.yml` runs lint, prettier, tests, and Android/iOS build steps on push/PR.
- `release.yml` triggers on tag pushes (v\*), builds artifacts and creates GitHub Release.
- `publish.yml` is present to publish artifacts to stores — requires repository secrets and signing credentials.

Required repository secrets for full automation

- `GH_PAT` — GitHub token (if workflows need repo access beyond default)
- Android:
  - `ANDROID_KEYSTORE_BASE64` (base64-encoded keystore)
  - `ANDROID_KEYSTORE_PASSWORD`
  - `ANDROID_KEY_ALIAS`
  - `ANDROID_KEY_PASSWORD`
- iOS (example):
  - `IOS_CERT_BASE64`
  - `IOS_CERT_PASSWORD`
  - `MATCH_PASSWORD`
  - `FASTLANE_USER`
  - `FASTLANE_APPLE_APPLICATION_SPECIFIC_PASSWORD`

Maintenance & cleanup recommendations

- Protect `dev` (default) and `main` branches in repository settings; avoid deleting them.
- Remove local branches that are merged into `dev` to keep workspace tidy.
- For remote branch cleanup: delete remote branches only if merged into `dev` and no longer needed by other developers.

Testing & QA

- Unit tests: `npm test` (Jest). Current small test suite passes.
- Lint: `npm run lint` (ESLint). Run in CI on PRs.

Next steps for me to complete (if you want me to continue automatically)

1. Scan codebase for `TODO`/`FIXME`/`console.log` and prepare fixes.
2. Identify and remove stale local branches merged into `dev` and optionally delete merged remote branches.
3. Run deeper static checks / TypeScript checks (if enabled) and fix issues.
4. Finalize release automation by adding required repository secrets and triggering a tag push.

Contact / Notes

- The `RELEASE.md` contains commands and examples for keystore base64 encoding and tag pushing.
- For iOS publishing, a macOS runner and Apple credentials are required.

Generated on: 2025-12-13
