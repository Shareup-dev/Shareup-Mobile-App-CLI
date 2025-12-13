#!/usr/bin/env bash
set -euo pipefail

# install_deps.sh
# Installs JS dependencies for the migrated ShareupFrontend and runs iOS pods if available.
# Run this on a machine with Node 20+, yarn/npm and (for iOS) CocoaPods installed.

ROOT_DIR=$(cd "$(dirname "${BASH_SOURCE[0]}")/ShareupFrontend" && pwd)
echo "Installing dependencies in $ROOT_DIR"

if [ -d "$ROOT_DIR" ]; then
  cd "$ROOT_DIR"
else
  echo "ShareupFrontend directory not found: $ROOT_DIR" >&2
  exit 1
fi

if command -v yarn >/dev/null 2>&1; then
  echo "Using yarn to install packages..."
  yarn install
else
  echo "Using npm to install packages..."
  npm ci || npm install
fi

if [ -d ios ]; then
  if command -v pod >/dev/null 2>&1; then
    echo "Installing iOS pods..."
    cd ios && pod install || true
    cd ..
  else
    echo "CocoaPods not found. Install CocoaPods to run pod install for iOS." >&2
  fi
fi

echo "Install complete. Suggested next steps:"
echo "  npx react-native start --reset-cache"
echo "  npx react-native run-android"
echo "  npx react-native run-ios"
