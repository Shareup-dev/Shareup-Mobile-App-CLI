#!/usr/bin/env bash
set -euo pipefail

# Temporarily remove native modules from node_modules during CI to avoid
# Gradle/NDK incompatibilities. This does NOT modify package.json — it's
# safe and reversible. Run locally with: bash scripts/ci/remove-problematic-modules.sh

MODULES=(
  react-native-flipper
  react-native-camera
  react-native-maps
  react-native-reanimated
  react-native-video
  react-native-image-crop-picker
  react-native-image-picker
  react-native-fast-image
  react-native-linear-gradient
)

echo "Removing problematic native modules from node_modules (temporary)"
for m in "${MODULES[@]}"; do
  if [ -d "node_modules/$m" ]; then
    echo "rm -rf node_modules/$m"
    rm -rf "node_modules/$m" || true
  else
    echo "skip: node_modules/$m not present"
  fi
done

echo "Listing node_modules top entries for verification"
ls -la node_modules | sed -n '1,200p' || true

echo "Done. Note: this is a temporary CI-only removal. Do not commit node_modules changes."
