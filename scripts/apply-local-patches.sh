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
