#!/usr/bin/env bash
set -euo pipefail

# Copy local shim files into node_modules to avoid parsing Flow/TS in RN internals
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DEST="$ROOT/node_modules/react-native/jest"

if [ ! -d "$DEST" ]; then
  echo "node_modules/react-native/jest not found; run npm install first"
  exit 1
fi

echo "Applying local React Native jest mock shim..."
cp "$ROOT/patches-applied/react-native-jest-mock.js" "$DEST/mock.js"
echo "Applied mock to $DEST/mock.js"

# CI/workflow: strip simple TypeScript/Flow 'as' casts from react-native runtime
# Metro/Babel may attempt to parse Flow/TS syntax inside node_modules/react-native
# which can fail with the default parser. This is a small, targeted workaround
# applied at install time so the bundler sees plain JS.
RN_INDEX="$ROOT/node_modules/react-native/index.js"
if [ -f "$RN_INDEX" ]; then
  echo "Stripping simple 'as' casts from $RN_INDEX"
  # Replace patterns like: "} as ReactNativePublicAPI;" with "};"
  sed -E -i.bak 's/\}\s+as\s+[A-Za-z0-9_<>:, \t]*;/\};/g' "$RN_INDEX" || true
  echo "Backup of original saved as $RN_INDEX.bak"
fi
