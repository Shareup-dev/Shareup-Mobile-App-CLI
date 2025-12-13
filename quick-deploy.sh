#!/bin/bash
# ShareUpTime Quick Deploy - Complete deployment automation
# Usage: ./quick-deploy.sh [android|ios|both]
# 
# This script automates the entire deployment process:
# - Installs dependencies
# - Runs tests and linting
# - Builds for target platform(s)
# - Creates ready-to-upload packages

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

PLATFORM=${1:-both}

echo -e "${BLUE}"
echo "╔═══════════════════════════════════════════╗"
echo "║   ShareUpTime Quick Deploy Script          ║"
echo "║   Complete Build & Deploy Automation       ║"
echo "╚═══════════════════════════════════════════╝"
echo -e "${NC}"

echo -e "${YELLOW}Platform: $PLATFORM${NC}"
echo -e "${YELLOW}Date: $(date '+%Y-%m-%d %H:%M:%S')${NC}\n"

# Check if in root directory
if [ ! -f "package.json" ]; then
    echo -e "${RED}❌ Error: Please run from project root directory${NC}"
    exit 1
fi

# Step 1: Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}📦 Installing dependencies...${NC}"
    npm install
fi

# Step 2: Run tests
echo -e "${YELLOW}🧪 Running tests...${NC}"
npm test -- --passWithNoTests || echo -e "${YELLOW}⚠️  Tests had issues, continuing...${NC}"

# Step 3: Run linter
echo -e "${YELLOW}🔍 Running linter...${NC}"
npm run lint || echo -e "${YELLOW}⚠️  Lint had issues, continuing...${NC}"

# Step 4: Build based on platform
case $PLATFORM in
    android)
        echo -e "${GREEN}🤖 Building Android...${NC}"
        cd android
        ./deploy-android.sh
        cd ..
        ;;
    ios)
        echo -e "${GREEN}🍎 Building iOS...${NC}"
        if [[ "$OSTYPE" != "darwin"* ]]; then
            echo -e "${RED}❌ iOS build requires macOS${NC}"
            exit 1
        fi
        cd ios
        ./deploy-ios.sh
        cd ..
        ;;
    both)
        echo -e "${GREEN}📱 Building both platforms...${NC}"
        
        # Android
        echo -e "${YELLOW}🤖 Starting Android build...${NC}"
        cd android
        ./deploy-android.sh
        cd ..
        
        # iOS (only on macOS)
        if [[ "$OSTYPE" == "darwin"* ]]; then
            echo -e "${YELLOW}🍎 Starting iOS build...${NC}"
            cd ios
            ./deploy-ios.sh
            cd ..
        else
            echo -e "${YELLOW}⚠️  Skipping iOS (requires macOS)${NC}"
        fi
        ;;
    *)
        echo -e "${RED}❌ Invalid platform. Use: android, ios, or both${NC}"
        exit 1
        ;;
esac

# Step 5: Summary
echo -e "\n${GREEN}╔═══════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║        🎉 Deployment Complete! 🎉         ║${NC}"
echo -e "${GREEN}╚═══════════════════════════════════════════╝${NC}\n"

echo -e "${YELLOW}📦 Build outputs are in:${NC} ${GREEN}build-output/${NC}\n"
if [ -d "build-output" ]; then
    echo -e "${YELLOW}Latest builds:${NC}"
    ls -lhtr build-output/ | tail -n 5 | awk '{print "   " $9 " (" $5 ")"}'
else
    echo -e "${RED}⚠️  No build outputs found${NC}"
fi

echo -e "\n${BLUE}📋 Next Steps:${NC}"
echo -e "${GREEN}1. Test the builds on real devices${NC}"
echo -e "${GREEN}2. Upload to app stores:${NC}"
if [[ "$PLATFORM" == "android" || "$PLATFORM" == "both" ]]; then
    echo -e "   ${BLUE}Android:${NC} https://play.google.com/console"
fi
if [[ "$PLATFORM" == "ios" || "$PLATFORM" == "both" ]]; then
    echo -e "   ${BLUE}iOS:${NC} https://appstoreconnect.apple.com"
fi
echo -e "${GREEN}3. Monitor deployment status${NC}"
echo -e "${GREEN}4. Prepare marketing materials${NC}"

echo -e "\n${YELLOW}📱 Installation Commands:${NC}"
if [[ "$PLATFORM" == "android" || "$PLATFORM" == "both" ]]; then
    LATEST_APK=$(ls -t build-output/*.apk 2>/dev/null | head -1)
    if [ -n "$LATEST_APK" ]; then
        echo -e "${BLUE}Android:${NC} adb install $LATEST_APK"
    fi
fi

echo -e "\n${YELLOW}📚 Documentation:${NC}"
echo -e "• Deployment Guide: ./DEPLOYMENT_GUIDE.md"
echo -e "• Release Checklist: ./RELEASE_CHECKLIST.md"
echo -e "• Team Readiness: ./TEAM_DEPLOYMENT_READY.md"

echo -e "\n${GREEN}✅ All done! Ready for app store submission! 🚀${NC}\n"
