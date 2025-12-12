#!/bin/bash
# ShareUpTime Android Deployment Script
# This script builds and prepares Android app for deployment
# Usage: ./deploy-android.sh [release|debug]

set -e  # Exit on any error

echo "🚀 ShareUpTime Android Deployment Script"
echo "=========================================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
APP_NAME="ShareUpTime"
PACKAGE_NAME="com.shareup"
BUILD_TYPE=${1:-release}  # Default to release, can pass 'debug' as argument

echo -e "${YELLOW}📦 Build Type: $BUILD_TYPE${NC}"
echo -e "${YELLOW}📱 App: $APP_NAME${NC}"
echo -e "${YELLOW}📦 Package: $PACKAGE_NAME${NC}"

# Check if we're in the right directory
if [ ! -f "build.gradle" ]; then
    echo -e "${RED}❌ Error: Not in android directory. Please run from android/${NC}"
    exit 1
fi

# Step 1: Clean previous builds
echo -e "\n${YELLOW}🧹 Cleaning previous builds...${NC}"
./gradlew clean

# Step 2: Check for keystore (only for release builds)
if [ "$BUILD_TYPE" = "release" ]; then
    echo -e "\n${YELLOW}🔑 Checking for release keystore...${NC}"
    
    if [ ! -f "app/my-release-key.keystore" ]; then
        echo -e "${RED}⚠️  Release keystore not found!${NC}"
        echo -e "${YELLOW}Creating a new keystore...${NC}"
        
        # Create keystore directory if not exists
        mkdir -p app
        
        # Generate keystore
        keytool -genkeypair -v \
            -storetype PKCS12 \
            -keystore app/my-release-key.keystore \
            -alias my-key-alias \
            -keyalg RSA \
            -keysize 2048 \
            -validity 10000 \
            -storepass shareup2025 \
            -keypass shareup2025 \
            -dname "CN=ShareUpTime, OU=Mobile, O=ShareUpTime, L=Istanbul, ST=Istanbul, C=TR"
        
        echo -e "${GREEN}✅ Keystore created successfully${NC}"
        echo -e "${YELLOW}⚠️  IMPORTANT: Save this keystore and passwords securely!${NC}"
        echo -e "Keystore password: shareup2025"
        echo -e "Key alias: my-key-alias"
        echo -e "Key password: shareup2025"
    else
        echo -e "${GREEN}✅ Keystore found${NC}"
    fi
    
    # Create gradle.properties if not exists
    if [ ! -f "gradle.properties" ]; then
        echo -e "\n${YELLOW}📝 Creating gradle.properties...${NC}"
        cat > gradle.properties << EOF
# Release keystore configuration
MYAPP_UPLOAD_STORE_FILE=my-release-key.keystore
MYAPP_UPLOAD_KEY_ALIAS=my-key-alias
MYAPP_UPLOAD_STORE_PASSWORD=shareup2025
MYAPP_UPLOAD_KEY_PASSWORD=shareup2025

# Build optimizations
org.gradle.jvmargs=-Xmx2048m -XX:MaxPermSize=512m -XX:+HeapDumpOnOutOfMemoryError -Dfile.encoding=UTF-8
org.gradle.parallel=true
org.gradle.configureondemand=true
org.gradle.daemon=true

# AndroidX
android.useAndroidX=true
android.enableJetifier=true
EOF
        echo -e "${GREEN}✅ gradle.properties created${NC}"
    fi
fi

# Step 3: Build the app
echo -e "\n${YELLOW}🔨 Building $BUILD_TYPE APK...${NC}"
if [ "$BUILD_TYPE" = "release" ]; then
    ./gradlew assembleRelease
    APK_PATH="app/build/outputs/apk/release/app-release.apk"
else
    ./gradlew assembleDebug
    APK_PATH="app/build/outputs/apk/debug/app-debug.apk"
fi

# Step 4: Check if build was successful
if [ ! -f "$APK_PATH" ]; then
    echo -e "${RED}❌ Build failed! APK not found at $APK_PATH${NC}"
    exit 1
fi

# Step 5: Get APK info
APK_SIZE=$(du -h "$APK_PATH" | cut -f1)
echo -e "\n${GREEN}✅ Build successful!${NC}"
echo -e "${GREEN}📦 APK Location: $APK_PATH${NC}"
echo -e "${GREEN}📊 APK Size: $APK_SIZE${NC}"

# Step 6: Bundle for Play Store (only for release)
if [ "$BUILD_TYPE" = "release" ]; then
    echo -e "\n${YELLOW}📦 Building Android App Bundle (AAB) for Play Store...${NC}"
    ./gradlew bundleRelease
    
    AAB_PATH="app/build/outputs/bundle/release/app-release.aab"
    if [ -f "$AAB_PATH" ]; then
        AAB_SIZE=$(du -h "$AAB_PATH" | cut -f1)
        echo -e "${GREEN}✅ AAB created successfully!${NC}"
        echo -e "${GREEN}📦 AAB Location: $AAB_PATH${NC}"
        echo -e "${GREEN}📊 AAB Size: $AAB_SIZE${NC}"
    fi
fi

# Step 7: Create output directory
OUTPUT_DIR="../build-output"
mkdir -p "$OUTPUT_DIR"

# Step 8: Copy builds to output directory
echo -e "\n${YELLOW}📂 Copying builds to output directory...${NC}"
TIMESTAMP=$(date +"%Y%m%d_%H%M%S")

if [ "$BUILD_TYPE" = "release" ]; then
    cp "$APK_PATH" "$OUTPUT_DIR/shareup-release-${TIMESTAMP}.apk"
    if [ -f "$AAB_PATH" ]; then
        cp "$AAB_PATH" "$OUTPUT_DIR/shareup-release-${TIMESTAMP}.aab"
    fi
else
    cp "$APK_PATH" "$OUTPUT_DIR/shareup-debug-${TIMESTAMP}.apk"
fi

echo -e "${GREEN}✅ Builds copied to $OUTPUT_DIR${NC}"

# Step 9: Display summary
echo -e "\n${GREEN}======================================"
echo -e "✅ Android Deployment Complete!"
echo -e "======================================${NC}"
echo -e "\n${YELLOW}📋 Summary:${NC}"
echo -e "App: $APP_NAME"
echo -e "Package: $PACKAGE_NAME"
echo -e "Build Type: $BUILD_TYPE"
echo -e "Output Directory: $OUTPUT_DIR"
echo -e "\n${YELLOW}📱 Next Steps:${NC}"

if [ "$BUILD_TYPE" = "release" ]; then
    echo -e "1. ${GREEN}Test APK on device:${NC}"
    echo -e "   adb install $APK_PATH"
    echo -e "2. ${GREEN}Upload to Google Play Console:${NC}"
    echo -e "   → https://play.google.com/console"
    echo -e "   → Upload the AAB file: $AAB_PATH"
    echo -e "3. ${GREEN}Fill in store listing details${NC}"
    echo -e "4. ${GREEN}Submit for review${NC}"
    echo -e "\n${YELLOW}📝 Important Notes:${NC}"
    echo -e "• Keep your keystore file safe: app/my-release-key.keystore"
    echo -e "• Backup keystore passwords securely"
    echo -e "• Test thoroughly before production release"
else
    echo -e "1. ${GREEN}Install on device:${NC}"
    echo -e "   adb install $APK_PATH"
    echo -e "2. ${GREEN}Debug logs:${NC}"
    echo -e "   adb logcat | grep ShareUp"
    echo -e "3. ${GREEN}Check app info:${NC}"
    echo -e "   adb shell dumpsys package $PACKAGE_NAME"
fi

echo -e "\n${GREEN}🎉 Done!${NC}\n"
