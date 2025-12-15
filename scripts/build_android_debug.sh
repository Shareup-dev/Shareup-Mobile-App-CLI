#!/usr/bin/env bash
set -euo pipefail

# scripts/build_android_debug.sh
# Usage:
#   ./scripts/build_android_debug.sh [PATH_TO_ANDROID_SDK]
# If PATH_TO_ANDROID_SDK is omitted the script will try $ANDROID_SDK_ROOT, $ANDROID_HOME or $HOME/Android/Sdk

SDK_ARG=${1:-}
PROJECT_DIR="$(cd "$(dirname "$0")/.." && pwd)"
ANDROID_DIR_CANDIDATES=()

if [[ -n "$SDK_ARG" ]]; then
  ANDROID_DIR_CANDIDATES+=("$SDK_ARG")
fi

if [[ -n "${ANDROID_SDK_ROOT:-}" ]]; then
  ANDROID_DIR_CANDIDATES+=("$ANDROID_SDK_ROOT")
fi
if [[ -n "${ANDROID_HOME:-}" ]]; then
  ANDROID_DIR_CANDIDATES+=("$ANDROID_HOME")
fi
ANDROID_DIR_CANDIDATES+=("$HOME/Android/Sdk")

SDK_DIR=""
for p in "${ANDROID_DIR_CANDIDATES[@]}"; do
  if [[ -d "$p" ]]; then
    SDK_DIR="$p"
    break
  fi
done

if [[ -z "$SDK_DIR" ]]; then
  echo "ERROR: Android SDK not found. Provide the path as first arg or set ANDROID_SDK_ROOT / ANDROID_HOME." >&2
  echo "Searched: ${ANDROID_DIR_CANDIDATES[*]}" >&2
  exit 1
fi

echo "Using Android SDK: $SDK_DIR"

# Ensure local.properties points to the SDK
LOCAL_PROPS_FILE="$PROJECT_DIR/android/local.properties"
SDK_DIR_ESCAPED="$SDK_DIR"

if [[ -f "$LOCAL_PROPS_FILE" ]]; then
  if ! grep -q "sdk.dir=" "$LOCAL_PROPS_FILE"; then
    echo "sdk.dir=$SDK_DIR_ESCAPED" >> "$LOCAL_PROPS_FILE"
    echo "Wrote sdk.dir to existing local.properties"
  else
    # replace existing sdk.dir if different
    EXISTING=$(grep "^sdk.dir=" "$LOCAL_PROPS_FILE" | cut -d'=' -f2- || true)
    if [[ "$EXISTING" != "$SDK_DIR_ESCAPED" ]]; then
      echo "Updating sdk.dir in local.properties (was: $EXISTING)"
      sed -i.bak "s|^sdk.dir=.*|sdk.dir=$SDK_DIR_ESCAPED|" "$LOCAL_PROPS_FILE"
    else
      echo "local.properties already points to SDK"
    fi
  fi
else
  echo "sdk.dir=$SDK_DIR_ESCAPED" > "$LOCAL_PROPS_FILE"
  echo "Created android/local.properties"
fi

# Export env vars for this process
export ANDROID_SDK_ROOT="$SDK_DIR"
export ANDROID_HOME="$SDK_DIR"

# Run Gradle assembleDebug
pushd "$PROJECT_DIR/android" >/dev/null
echo "Running: ./gradlew assembleDebug"
./gradlew assembleDebug --no-daemon
popd >/dev/null

echo "Build finished. APKs can be found under android/app/build/outputs/apk/"
