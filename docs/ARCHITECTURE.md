# Architecture (high level)

- Frontend: React Native app under `app/` and top-level components/screens in repo root.
- State: Redux plus React Context for auth/messages/notifications.
- Network: centralized API client (`app/api`), `authService`, and socket client (`socket.io-client`) located in `backendless/` helpers.
- Tests: Jest with manual mocks in `__mocks__/` for native modules.

*** End Patch