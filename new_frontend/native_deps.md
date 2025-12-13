# Native Dependencies & Manual Setup Notes

This file lists packages in the migrated frontend that require additional native setup, Pod install, or manual configuration.

Important: run `bash ./install_deps.sh` from `new_frontend` on a machine with native toolchain.

Common native packages in this project and notes:

- `react-native-encrypted-storage`
  - iOS: `pod install` required; ensure minimum iOS deployment target >= 11.
  - Android: Gradle will auto-link; check `AndroidManifest` permissions.

- `react-native-camera`
  - Requires native setup (Android manifest, iOS permissions). Follow upstream README.

- `react-native-image-crop-picker`, `react-native-image-picker`
  - Require pods and Android manifest permissions (camera, storage). Check installation docs.

- `react-native-maps`
  - Requires API keys (Google/Apple) and native configuration in platform projects.

- `react-native-linear-gradient`, `react-native-fast-image`, `react-native-video`
  - Native modules: run Pod install and rebuild native projects.

- `react-native-reanimated`
  - Requires Babel plugin and MainApplication / MainActivity changes; follow upgrade notes.

- `react-native-push-notification`
  - Requires platform-specific setup for notifications (Firebase/FCM credentials for Android).

- `react-native-vector-icons`
  - Link fonts (usually auto on RN >=0.60, but confirm iOS project's Resources).

- `react-native-maps` and `react-native-maps` dependencies may require Google Maps SDK setup.

General advice:
- After `yarn install` / `npm ci`, run `cd ios && pod install`.
- Clear Metro cache on first run: `npx react-native start --reset-cache`.
- For Android, run a clean build: `cd android && ./gradlew clean && ./gradlew assembleDebug`.
- Review each native dependency README and follow platform-specific steps.
