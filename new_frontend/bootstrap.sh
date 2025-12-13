#!/usr/bin/env bash
set -euo pipefail

# bootstrap.sh
# Bootstraps a new React Native CLI project and installs core deps.
# Run this from /path/to/repo/new_frontend as non-root user with node + yarn/npm available.

APP_NAME="ShareupFrontend"
RN_VERSION="0.83.0"
TEMPLATE_FLAG="--template react-native-template-typescript"

echo "📦 Bootstrapping new React Native app: $APP_NAME (react-native@$RN_VERSION)"

if ! command -v npx >/dev/null 2>&1; then
  echo "npx not found. Install Node 20+ (comes with npx)." >&2
  exit 1
fi

# Create project (use template flag if you want TypeScript); comment out TEMPLATE_FLAG if not desired
# The `react-native init` wrapper has been deprecated in some environments; try the community CLI first.
if ! npx --yes @react-native-community/cli@latest init ${APP_NAME} ${TEMPLATE_FLAG}; then
  echo "Warning: community CLI init failed, falling back to react-native init..."
  npx react-native@${RN_VERSION} init ${APP_NAME} ${TEMPLATE_FLAG}
fi

cd ${APP_NAME}

echo "✅ Created $APP_NAME"

echo "Installing common dependencies (react-navigation, redux, etc.)"
# use yarn if available else npm
if command -v yarn >/dev/null 2>&1; then
  PKG_MANAGER="yarn"
  yarn add @react-navigation/native @react-navigation/native-stack react-native-gesture-handler react-native-reanimated react-native-screens react-native-safe-area-context react-native-vector-icons
  yarn add @reduxjs/toolkit react-redux
  yarn add axios apisauce
  yarn add react-native-splash-screen
  yarn -D eslint prettier eslint-config-prettier eslint-plugin-react eslint-plugin-react-hooks eslint-plugin-react-native jest @testing-library/react-native
else
  PKG_MANAGER="npm"
  npm install --save @react-navigation/native @react-navigation/native-stack react-native-gesture-handler react-native-reanimated react-native-screens react-native-safe-area-context react-native-vector-icons
  npm install --save @reduxjs/toolkit react-redux
  npm install --save axios apisauce
  npm install --save react-native-splash-screen
  npm install --save-dev eslint prettier eslint-config-prettier eslint-plugin-react eslint-plugin-react-hooks eslint-plugin-react-native jest @testing-library/react-native
fi

# Copy local helper configs from parent folder (if exist)
PARENT_DIR=$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)
if [ -f "$PARENT_DIR/.eslintrc.cjs" ]; then
  cp "$PARENT_DIR/.eslintrc.cjs" .
fi
if [ -f "$PARENT_DIR/.prettierrc" ]; then
  cp "$PARENT_DIR/.prettierrc" .
fi

# Make sure pods are installed for iOS
if [ -d ios ]; then
  echo "Installing CocoaPods (iOS)"
  cd ios && pod install && cd .. || true
fi

cat <<EOF

Bootstrap complete.
Next steps:
  cd ${APP_NAME}
  npx react-native start
  npx react-native run-android # or run-ios

Run the migration helper from the parent folder to copy existing UI files:
  node ../migrate_components.js ../

EOF
