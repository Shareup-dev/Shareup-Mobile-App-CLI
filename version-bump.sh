#!/bin/bash
# Version Bump Script
# Usage: ./version-bump.sh [major|minor|patch]

set -e

VERSION_TYPE=${1:-patch}

echo "🔢 ShareUp Version Bump"
echo "======================="

# Read current version from package.json
CURRENT_VERSION=$(node -p "require('./package.json').version")
echo "Current version: $CURRENT_VERSION"

# Split version into components
IFS='.' read -ra VERSION_PARTS <<< "$CURRENT_VERSION"
MAJOR=${VERSION_PARTS[0]}
MINOR=${VERSION_PARTS[1]}
PATCH=${VERSION_PARTS[2]}

# Bump version based on type
case $VERSION_TYPE in
    major)
        MAJOR=$((MAJOR + 1))
        MINOR=0
        PATCH=0
        ;;
    minor)
        MINOR=$((MINOR + 1))
        PATCH=0
        ;;
    patch)
        PATCH=$((PATCH + 1))
        ;;
    *)
        echo "❌ Invalid version type. Use: major, minor, or patch"
        exit 1
        ;;
esac

NEW_VERSION="$MAJOR.$MINOR.$PATCH"
echo "New version: $NEW_VERSION"

# Update package.json
echo "📝 Updating package.json..."
npm version $NEW_VERSION --no-git-tag-version

# Update Android version
echo "📝 Updating Android version..."
sed -i.bak "s/versionName \".*\"/versionName \"$NEW_VERSION\"/" android/app/build.gradle

# Calculate version code (MAJOR * 10000 + MINOR * 100 + PATCH)
VERSION_CODE=$((MAJOR * 10000 + MINOR * 100 + PATCH))
sed -i.bak "s/versionCode .*/versionCode $VERSION_CODE/" android/app/build.gradle

# Update iOS version
echo "📝 Updating iOS version..."
/usr/libexec/PlistBuddy -c "Set :CFBundleShortVersionString $NEW_VERSION" ios/shareup/Info.plist
/usr/libexec/PlistBuddy -c "Set :CFBundleVersion $VERSION_CODE" ios/shareup/Info.plist || true

# Update app.config.json
echo "📝 Updating app.config.json..."
node -e "
const config = require('./app.config.json');
config.app.version = '$NEW_VERSION';
config.app.buildNumber = '$VERSION_CODE';
config.platforms.android.versionName = '$NEW_VERSION';
config.platforms.android.versionCode = $VERSION_CODE;
config.platforms.ios.version = '$NEW_VERSION';
config.platforms.ios.buildNumber = '$VERSION_CODE';
config.deployment.lastBuildDate = new Date().toISOString().split('T')[0];
require('fs').writeFileSync('./app.config.json', JSON.stringify(config, null, 2));
"

echo "✅ Version bumped to $NEW_VERSION (code: $VERSION_CODE)"
echo ""
echo "📋 Next steps:"
echo "1. Review changes: git diff"
echo "2. Commit changes: git add . && git commit -m 'Bump version to $NEW_VERSION'"
echo "3. Create tag: git tag -a v$NEW_VERSION -m 'Release v$NEW_VERSION'"
echo "4. Push: git push && git push --tags"
