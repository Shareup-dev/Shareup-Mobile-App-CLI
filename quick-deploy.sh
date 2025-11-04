#!/bin/bash
# ShareUp Quick Deploy - Tüm platformlar için hızlı deployment
# Usage: ./quick-deploy.sh [android|ios|both]

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

PLATFORM=${1:-both}

echo -e "${BLUE}"
echo "╔════════════════════════════════════════╗"
echo "║   ShareUp Quick Deploy Script          ║"
echo "║   Build & Deploy için tek komut        ║"
echo "╚════════════════════════════════════════╝"
echo -e "${NC}"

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
echo -e "\n${GREEN}╔════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║        🎉 Build Complete! 🎉           ║${NC}"
echo -e "${GREEN}╚════════════════════════════════════════╝${NC}\n"

echo -e "${YELLOW}📦 Build outputs:${NC}"
if [ -d "build-output" ]; then
    ls -lh build-output/ | tail -n +2
else
    echo -e "${YELLOW}No build outputs found${NC}"
fi

echo -e "\n${BLUE}📋 Next steps:${NC}"
echo -e "1. Test the builds on devices"
echo -e "2. Upload to stores:"
echo -e "   - Android: https://play.google.com/console"
echo -e "   - iOS: https://appstoreconnect.apple.com"
echo -e "\n${GREEN}✅ All done!${NC}\n"
