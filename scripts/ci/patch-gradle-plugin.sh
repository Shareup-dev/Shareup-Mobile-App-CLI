#!/usr/bin/env bash
set -euo pipefail
FILE="node_modules/@react-native/gradle-plugin/settings-plugin/src/main/kotlin/com/facebook/react/ReactSettingsExtension.kt"
if [ ! -f "$FILE" ]; then
  echo "Patch target not found: $FILE"
  exit 0
fi
# Make a backup
cp "$FILE" "$FILE.bak" || true

# Replace settings.layout references with settings.rootDir variants
sed -i "s|settings\.layout\.rootDirectory\.file(\"build/generated/autolinking/autolinking.json\")\.asFile|File(settings.rootDir, \"build/generated/autolinking/autolinking.json\")|g" "$FILE" || true
sed -i "s|settings\.layout\.rootDirectory\.file(\"build/generated/autolinking/\")\.asFile|File(settings.rootDir, \"build/generated/autolinking/\")|g" "$FILE" || true
sed -i "s|settings\.layout\.rootDirectory\.dir(\"../\")\.asFile|settings.rootDir.parentFile|g" "$FILE" || true
sed -i "s|settings\.layout\.rootDirectory\.dir(\"../\")\.files(\"yarn.lock\", \"package-lock.json\", \"package.json\", \"react-native.config.js\")|settings.files(File(settings.rootDir.parentFile, \"yarn.lock\"), File(settings.rootDir.parentFile, \"package-lock.json\"), File(settings.rootDir.parentFile, \"package.json\"), File(settings.rootDir.parentFile, \"react-native.config.js\"))|g" "$FILE" || true

echo "Patched $FILE (backup at $FILE.bak)"
