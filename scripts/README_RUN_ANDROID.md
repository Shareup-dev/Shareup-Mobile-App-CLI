# Run the Android debug build locally

This repo contains a helper script to write `android/local.properties` (if needed) and run a debug Gradle build.

Usage:

```bash
# Option A: provide SDK path explicitly
./scripts/build_android_debug.sh /path/to/Android/Sdk

# Option B: rely on env vars
export ANDROID_SDK_ROOT=/path/to/Android/Sdk
./scripts/build_android_debug.sh

# On success you'll see the debug APK at:
# android/app/build/outputs/apk/debug/app-debug.apk
```

Notes

- The script must be run on a machine with the Android SDK and Java installed.
- If you want to also start an emulator, use Android Studio or `emulator -avd <name>` before `npx react-native run-android`.
- If you need help creating an AVD or running on a physical device, ask and I'll provide step-by-step commands.
