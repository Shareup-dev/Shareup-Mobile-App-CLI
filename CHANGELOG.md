# Changelog

All notable changes for this repository are recorded in this file.

## [v1.0.0-migration] - 2025-12-13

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


