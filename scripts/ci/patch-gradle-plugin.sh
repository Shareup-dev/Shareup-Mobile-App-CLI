#!/usr/bin/env bash
set -euo pipefail
FILE="node_modules/@react-native/gradle-plugin/settings-plugin/src/main/kotlin/com/facebook/react/ReactSettingsExtension.kt"
if [ ! -f "$FILE" ]; then
  echo "Patch target not found: $FILE"
  exit 0
fi
# Make a backup
cp "$FILE" "$FILE.bak" || true
perl -0777 -pe "s/settings\.layout\.rootDirectory\.file\(\"build\/generated\/autolinking\/autolinking.json\"\)\.asFile/File(settings.rootDir, \"build\/generated\/autolinking\/autolinking.json\")/g" -i "$FILE"
perl -0777 -pe "s/settings\.layout\.rootDirectory\.file\(\"build\/generated\/autolinking\/\"\)\.asFile/File(settings.rootDir, \"build\/generated\/autolinking\/\")/g" -i "$FILE"
perl -0777 -pe "s/settings\.layout\.rootDirectory\.dir\(\"\.\.\/\"\)\.asFile/settings.rootDir.parentFile/g" -i "$FILE"
perl -0777 -pe "s/settings\.layout\.rootDirectory\.dir\(\"\.\.\/\"\)\.files\(([^)]+)\)/settings.files( File(settings.rootDir.parentFile, 'yarn.lock'), File(settings.rootDir.parentFile, 'package-lock.json'), File(settings.rootDir.parentFile, 'package.json'), File(settings.rootDir.parentFile, 'react-native.config.js') )/g" -i "$FILE"
# Tidy: collapse multi-line map formatting
perl -0777 -pe "s/windowsAwareCommandLine\([^)]*\)\.map \{\s*it\.toString\(\)\s*\}/windowsAwareCommandLine(listOf(\"npx\", \"@react-native-community/cli\", \"config\")).map { it.toString() }/g" -i "$FILE"

echo "Patched $FILE (backup at $FILE.bak)"
