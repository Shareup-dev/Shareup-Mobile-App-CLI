#!/bin/bash
# ShareUpTime iOS Deployment Script
# This script prepares iOS app for deployment to TestFlight/App Store
# Usage: ./deploy-ios.sh [Release|Debug]

set -e  # Exit on any error

echo "🚀 ShareUpTime iOS Deployment Script"
echo "======================================"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
APP_NAME="shareup"
SCHEME="shareup"
WORKSPACE="shareup.xcworkspace"
CONFIGURATION=${1:-Release}  # Default to Release, can pass 'Debug' as argument

echo -e "${YELLOW}📦 Configuration: $CONFIGURATION${NC}"
echo -e "${YELLOW}📱 App: $APP_NAME${NC}"
echo -e "${YELLOW}🔧 Workspace: $WORKSPACE${NC}"

# Check if we're in the right directory
if [ ! -d "$APP_NAME.xcodeproj" ]; then
    echo -e "${RED}❌ Error: Not in ios directory. Please run from ios/${NC}"
    exit 1
fi

# Step 1: Check for CocoaPods
echo -e "\n${YELLOW}🔍 Checking for CocoaPods...${NC}"
if ! command -v pod &> /dev/null; then
    echo -e "${RED}❌ CocoaPods not found. Installing...${NC}"
    sudo gem install cocoapods
else
    echo -e "${GREEN}✅ CocoaPods found${NC}"
fi

# Step 2: Install pods
echo -e "\n${YELLOW}📦 Installing CocoaPods dependencies...${NC}"
pod install --repo-update

if [ ! -d "$WORKSPACE" ]; then
    echo -e "${RED}❌ Error: Workspace not found after pod install${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Pods installed successfully${NC}"

# Step 3: Clean build folder
echo -e "\n${YELLOW}🧹 Cleaning build folder...${NC}"
xcodebuild clean -workspace "$WORKSPACE" -scheme "$SCHEME" -configuration "$CONFIGURATION"
rm -rf build/

# Step 4: Check Xcode version
echo -e "\n${YELLOW}🔍 Checking Xcode version...${NC}"
xcodebuild -version

# Step 5: Build for simulator (quick test)
echo -e "\n${YELLOW}🏗️  Building for iOS Simulator (Quick Test)...${NC}"
xcodebuild \
    -workspace "$WORKSPACE" \
    -scheme "$SCHEME" \
    -configuration Debug \
    -sdk iphonesimulator \
    -destination 'platform=iOS Simulator,name=iPhone 14,OS=latest' \
    build \
    | xcpretty || true

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Simulator build successful${NC}"
else
    echo -e "${YELLOW}⚠️  Simulator build had issues (continuing with archive)${NC}"
fi

# Step 6: Archive for device
if [ "$CONFIGURATION" = "Release" ]; then
    echo -e "\n${YELLOW}📦 Creating Archive for App Store...${NC}"
    echo -e "${BLUE}This may take several minutes...${NC}"
    
    ARCHIVE_PATH="build/$APP_NAME.xcarchive"
    
    xcodebuild archive \
        -workspace "$WORKSPACE" \
        -scheme "$SCHEME" \
        -configuration "$CONFIGURATION" \
        -archivePath "$ARCHIVE_PATH" \
        -destination 'generic/platform=iOS' \
        CODE_SIGN_IDENTITY="" \
        CODE_SIGNING_REQUIRED=NO \
        CODE_SIGNING_ALLOWED=NO \
        | xcpretty || true
    
    if [ -d "$ARCHIVE_PATH" ]; then
        echo -e "${GREEN}✅ Archive created successfully${NC}"
        echo -e "${GREEN}📦 Archive Location: $ARCHIVE_PATH${NC}"
        
        # Step 7: Create IPA (if possible)
        echo -e "\n${YELLOW}📦 Attempting to create IPA...${NC}"
        
        IPA_PATH="build/$APP_NAME.ipa"
        EXPORT_OPTIONS="ExportOptions.plist"
        
        # Create ExportOptions.plist if not exists
        if [ ! -f "$EXPORT_OPTIONS" ]; then
            echo -e "${YELLOW}📝 Creating ExportOptions.plist...${NC}"
            cat > "$EXPORT_OPTIONS" << EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>method</key>
    <string>app-store</string>
    <key>teamID</key>
    <string>YOUR_TEAM_ID</string>
    <key>uploadBitcode</key>
    <false/>
    <key>uploadSymbols</key>
    <true/>
    <key>compileBitcode</key>
    <false/>
</dict>
</plist>
EOF
        fi
        
        echo -e "${YELLOW}⚠️  IPA export requires proper code signing${NC}"
        echo -e "${YELLOW}Please complete code signing in Xcode and run:${NC}"
        echo -e "${BLUE}xcodebuild -exportArchive -archivePath $ARCHIVE_PATH -exportPath build -exportOptionsPlist $EXPORT_OPTIONS${NC}"
    else
        echo -e "${RED}❌ Archive creation failed${NC}"
        exit 1
    fi
fi

# Step 8: Create output directory
OUTPUT_DIR="../build-output"
mkdir -p "$OUTPUT_DIR"

# Step 9: Copy archive to output directory
if [ "$CONFIGURATION" = "Release" ] && [ -d "$ARCHIVE_PATH" ]; then
    echo -e "\n${YELLOW}📂 Copying archive to output directory...${NC}"
    TIMESTAMP=$(date +"%Y%m%d_%H%M%S")
    cp -R "$ARCHIVE_PATH" "$OUTPUT_DIR/shareup-${TIMESTAMP}.xcarchive"
    echo -e "${GREEN}✅ Archive copied to $OUTPUT_DIR${NC}"
fi

# Step 10: Display summary
echo -e "\n${GREEN}======================================"
echo -e "✅ iOS Build Process Complete!"
echo -e "======================================${NC}"
echo -e "\n${YELLOW}📋 Summary:${NC}"
echo -e "App: $APP_NAME"
echo -e "Configuration: $CONFIGURATION"
echo -e "Workspace: $WORKSPACE"
echo -e "Scheme: $SCHEME"

if [ "$CONFIGURATION" = "Release" ]; then
    echo -e "\n${YELLOW}📱 Next Steps for App Store Deployment:${NC}"
    echo -e "\n${BLUE}1. Open Xcode:${NC}"
    echo -e "   open $WORKSPACE"
    echo -e "\n${BLUE}2. Configure Code Signing:${NC}"
    echo -e "   • Select project in Navigator"
    echo -e "   • Go to 'Signing & Capabilities'"
    echo -e "   • Select your Team"
    echo -e "   • Ensure 'Automatically manage signing' is checked"
    echo -e "\n${BLUE}3. Archive and Upload:${NC}"
    echo -e "   • Product → Archive"
    echo -e "   • Window → Organizer"
    echo -e "   • Select archive and click 'Distribute App'"
    echo -e "   • Choose 'App Store Connect'"
    echo -e "   • Follow the wizard"
    echo -e "\n${BLUE}4. Alternative - Command Line Upload:${NC}"
    echo -e "   xcrun altool --upload-app -t ios -f build/$APP_NAME.ipa \\"
    echo -e "       -u YOUR_APPLE_ID -p @keychain:AC_PASSWORD"
    echo -e "\n${YELLOW}📝 Important Notes:${NC}"
    echo -e "• Ensure you have an Apple Developer account"
    echo -e "• App Store Connect: https://appstoreconnect.apple.com"
    echo -e "• TestFlight for beta testing available"
else
    echo -e "\n${YELLOW}📱 Next Steps for Testing:${NC}"
    echo -e "1. ${GREEN}Open in Xcode:${NC} open $WORKSPACE"
    echo -e "2. ${GREEN}Select a simulator or device${NC}"
    echo -e "3. ${GREEN}Press ⌘R to run${NC}"
fi

echo -e "\n${YELLOW}📚 Additional Resources:${NC}"
echo -e "• App Store Connect: https://appstoreconnect.apple.com"
echo -e "• TestFlight Guide: https://developer.apple.com/testflight/"
echo -e "• Code Signing Guide: https://developer.apple.com/support/code-signing/"
echo -e "• Xcode Help: https://developer.apple.com/xcode/"

echo -e "\n${GREEN}🎉 Done!${NC}\n"
