# Changelog

All notable changes for this repository are recorded in this file.

## [v1.0.1] - 2026-01-01

### Changed - React Native CLI Migration & Optimization 🚀
- **Removed Expo dependencies** - Migrated from `@bugsnag/expo` to `@bugsnag/react-native` v8.5.0 for pure React Native CLI compatibility
- **Updated error tracking** - Modified `app/util/logger.js` to use React Native compatible Bugsnag import pattern
- **Optimized dependencies** - Removed 109 unused packages from package-lock.json
- **Moved development tools** - `react-native-flipper` moved to devDependencies (not needed in production)
- **Cleaned ESLint config** - Removed `.expo/` ignore pattern from eslint.config.mjs

### Improved
- **Build optimization** - Removed 1.7GB of old build artifacts and cache files
- **Fresh Android build** - Successfully built 100MB debug APK in 2m 31s
- **Updated React Native** - v0.83.1 with React 19.2.3
- **Updated core dependencies** - Redux Toolkit 2.11.2, Socket.IO Client 4.8.2, React Navigation 7.1.26

### Build Status
- ✅ Android debug APK: 100MB (4 architectures: arm64-v8a, armeabi-v7a, x86, x86_64)
- ✅ Native C++ modules compiled successfully
- ✅ All Gradle tasks completed (51 actionable tasks)
- ✅ 0 security vulnerabilities in production dependencies

## [unreleased] - 2025-12-22

- Finalized migration: cleaned temporary artifacts and duplicates
- Centralized API to <https://www.shareuptime.com>
- Added theme and navigation wiring for migrated frontend
- Fixed Jest/Babel configuration and added safe React Native mocks
- Ran Prettier and ESLint fixes across the codebase
- Added CI workflows for lint/test, Android and iOS builds
- Deleted obsolete migration scaffolding and finalized `main` branch
- Removed development debug logs (`console.log`) and tightened error logging
- Added `docs/ARCHITECTURE_DETAILED.md` with detailed architecture and CI/Release notes
- Added `SwapShipping` screen and route; Swap accept now navigates to shipping before checkout
- Added `scripts/check-routes.js` and `check-routes` npm script to validate navigation targets

---

For full details, inspect commits between the migration branch and prior `main`.

## [unreleased] - 2025-12-22

- Removed `react-native-image-slider-box` dependency and switched to `CustomImageSlider` (uses `react-native-image-viewing` and `react-native-video`).
- Added a `patch-package` patch (`patches/react-native+0.81.4.patch`) to make `react-native/jest/mock.js` compatible with our Jest environment and ensure reproducible test runs.


