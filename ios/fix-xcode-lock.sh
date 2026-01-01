#!/bin/bash
# Xcode Build Lock Fix Script
# Run this on your Mac when you get "database is locked" error

set -e

echo "🔧 Fixing Xcode Build Lock Issue..."
echo "===================================="

# Kill all xcodebuild processes
echo "1️⃣ Stopping xcodebuild processes..."
killall xcodebuild 2>/dev/null || echo "   No xcodebuild processes running"

# Kill Xcode if running
echo "2️⃣ Stopping Xcode..."
killall Xcode 2>/dev/null || echo "   Xcode not running"

# Clean DerivedData for this project
echo "3️⃣ Cleaning DerivedData..."
rm -rf ~/Library/Developer/Xcode/DerivedData/shareup-* 2>/dev/null || true
echo "   ✅ DerivedData cleaned"

# Clean Xcode caches
echo "4️⃣ Cleaning Xcode caches..."
rm -rf ~/Library/Caches/com.apple.dt.Xcode 2>/dev/null || true
echo "   ✅ Caches cleaned"

# Clean build folder in project
echo "5️⃣ Cleaning local build folder..."
rm -rf build/ 2>/dev/null || true
echo "   ✅ Local build folder cleaned"

# Clean and reinstall pods
echo "6️⃣ Reinstalling CocoaPods..."
rm -rf Pods Podfile.lock 2>/dev/null || true
pod install --repo-update
echo "   ✅ Pods reinstalled"

echo ""
echo "✅ All Done!"
echo ""
echo "📱 Next steps:"
echo "   1. Open workspace: open shareup.xcworkspace"
echo "   2. In Xcode: Product → Clean Build Folder (Cmd+Shift+K)"
echo "   3. Build: Product → Build (Cmd+B)"
echo ""
