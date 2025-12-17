# Emulator & Offline Setup (Frontend-only)

This document explains how to run the ShareUp mobile app in a frontend-only mode (no backend required) and where the key changes live so the team can find them quickly.

## Summary

- A debug APK is available at `artifacts/app-debug.apk` on the `dev` branch.
- The app supports `mockMode` to short-circuit network and socket behavior so UI remains functional offline.

## Quick install

1. Build or use the provided APK:

```bash
# Install on a connected device or running emulator
adb install -r artifacts/app-debug.apk
```

2. Launch the app on the emulator or device.

## What `mockMode` does

- Prevents outgoing API calls by returning safe defaults from service modules.
- Disables real WebSocket connections and exposes a local emitter API.
- Keeps reachability checks returning healthy so UI components render normally.

## Key files and why they changed

- `app/config/settings.js` — `mockMode` flag and development API override
- `app/services/authAxios.js` — safe axios instance fallback
- `app/services/chatAxios.js` — same pattern for chat APIs
- `app/services/websocketClient.js` — no-op socket client with local event emitter
- `app/hooks/useIsReachable.js` — short-circuited reachability value

## Where to look in the repo (quick map)

- App entry: `index.js`, `App.js`
- Config: `app/config/settings.js`
- Services: `app/services/` (all network wrappers)
- Real-time contexts: `app/contexts/` and `app/services/websocketClient.js`
- Redux store: `app/redux/store.js`

## Troubleshooting

- If the APK is missing: run `cd android && ./gradlew assembleDebug` then copy `android/app/build/outputs/apk/debug/app-debug.apk` to `artifacts/`.
- If emulator fails to start due to missing system images or disk space, install Android SDK components via Android Studio or use `sdkmanager` and ensure sufficient disk space.

## Next steps for the team

- Consider adding `artifacts/` to Git LFS for large artifacts.
- Add a release pipeline to upload debug/release APKs to a shared downloads location (e.g., GitHub Releases or S3).

