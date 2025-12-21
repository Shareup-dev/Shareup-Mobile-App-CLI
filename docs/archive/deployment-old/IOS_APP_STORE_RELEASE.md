# iOS App Store Release Guide - ShareUp Mobile App

## 📋 Pre-Release Checklist

### ✅ Requirements

- [ ] macOS computer with Xcode installed
- [ ] Apple Developer Account ($99/year)
- [ ] iOS device or simulator for testing
- [ ] App Store Connect access

### 📱 App Information

- **Bundle ID**: com.shareup (must match Xcode project)
- **Version**: 1.0
- **Build Number**: 1
- **Min iOS Version**: Check Info.plist
- **Supported Devices**: iPhone, iPad (Universal)

---

## 🛠️ Step 1: Xcode Setup

### A. Open Project

```bash
cd ios
open shareup.xcworkspace  # Use .xcworkspace, NOT .xcodeproj

```text

### B. Configure Signing

1. Select **shareup** project in navigator
2. Select **shareup** target
3. Go to **Signing & Capabilities** tab
4. Enable **Automatically manage signing**
5. Select your **Team** (Developer account)
6. Xcode will auto-create provisioning profile

### C. Update Version

1. In **General** tab:
   - **Version**: 1.0
   - **Build**: 1
2. Or edit `ios/shareup/Info.plist`:

   ```xml
   <key>CFBundleShortVersionString</key>
   <string>1.0</string>
   <key>CFBundleVersion</key>
   <string>1</string>
   ```text

---

## 📦 Step 2: Install Dependencies

```bash
cd ios
pod install
cd ..

```text

#### If CocoaPods not installed:

```bash
sudo gem install cocoapods

```text

---

## 🏗️ Step 3: Build and Archive

### A. Clean Build Folder

In Xcode: **Product → Clean Build Folder** (⇧⌘K)

### B. Select Device

Top toolbar: Select **Any iOS Device (arm64)**

### C. Create Archive

1. **Product → Archive** (⌘B then wait)
2. Wait for build to complete (5-15 minutes)
3. Organizer window opens automatically

### D. Validate Archive

In Organizer:

1. Select your archive
2. Click **Validate App**
3. Choose distribution method: **App Store Connect**
4. Select signing options (automatic recommended)
5. Wait for validation (checks for issues)
6. Review warnings/errors

### E. Distribute Archive

1. Click **Distribute App**
2. Choose **App Store Connect**
3. Select **Upload**
4. Review app info and signing
5. Click **Upload**
6. Wait for upload to complete (may take 10-30 minutes)

---

## 🎮 Step 4: App Store Connect Setup

### A. Create App

1. Go to <https://appstoreconnect.apple.com>
2. Click **My Apps** → **+** → **New App**
3. Fill details:
   - **Platforms**: iOS
   - **Name**: ShareUp
   - **Primary Language**: English (U.S.)
   - **Bundle ID**: com.shareup
   - **SKU**: shareup-ios-app (unique identifier)
   - **User Access**: Full Access

### B. App Information

Navigate to **App Information** section:

- **Name**: ShareUp
- **Subtitle** (30 chars): Connect and share with friends
- **Privacy Policy URL**: <https://www.shareuptime.com/privacy-policy>
- **Category**:
  - Primary: Social Networking
  - Secondary: Photo & Video
- **Content Rights**: Check if contains third-party content
- **Age Rating**: Complete questionnaire → Expected: 12+ (social media)

### C. Pricing and Availability

- **Price**: Free
- **Availability**: All territories (or select specific countries)
- **Pre-Order**: No (for initial release)

### D. App Privacy

Complete **App Privacy** questionnaire:

1. **Data Collection**: Yes
2. **Data Types**:
   - Contact Info (email, name)
   - User Content (photos, videos, messages, posts)
   - Identifiers (user ID)
   - Usage Data (product interactions)
   - Diagnostics (crash data)
3. **Data Use**:
   - App functionality
   - Analytics
   - Product personalization
4. **Data Linked to User**: Yes
5. **Tracking**: No (unless using third-party analytics with tracking)

---

## 📱 Step 5: Prepare Store Listing

### A. Screenshots (Required)

Create screenshots for ALL required device sizes:

**iPhone 6.7" Display** (1290 x 2796 pixels):

- iPhone 14 Pro Max, 15 Pro Max
- Min 1, max 10 screenshots

**iPhone 6.5" Display** (1242 x 2688 pixels):

- iPhone 11 Pro Max, XS Max
- Min 1, max 10 screenshots

**iPhone 5.5" Display** (1242 x 2208 pixels):

- iPhone 8 Plus, 7 Plus, 6s Plus
- Min 1, max 10 screenshots

**iPad Pro 12.9" Display** (2048 x 2732 pixels):

- iPad Pro 12.9-inch
- Min 1, max 10 screenshots

#### Screenshot Tips:

- Use Simulator: Xcode → Open Developer Tool → Simulator
- Capture: ⌘S in Simulator
- Localize to simulator size needed
- Show actual app screens (no mockups)

#### Recommended Screens:

1. Login/Welcome screen
2. News Feed with posts
3. Post with reactions
4. Reels/Stories screen
5. Messages/Chat interface
6. User Profile
7. Groups screen
8. Create Post screen

### B. App Preview (Optional)

- Video preview: 15-30 seconds
- Same sizes as screenshots
- .mov or .mp4 format
- Shows app in action

### C. Description

**Promotional Text** (170 chars, can be updated anytime):

```text
Connect with friends through posts, reels, stories, and messages. Express yourself with reactions, albums, and more. Join ShareUp today!

```text

**Description** (4000 chars max):

```text
ShareUp - Your Social Connection Hub

Connect with friends and family through ShareUp, a feature-rich social media platform designed for meaningful interactions.

KEY FEATURES:

📱 NEWS FEED
Stay updated with posts from friends and groups. Like, comment, and react with multiple emoji reactions.

🎥 REELS & STORIES
Share short videos and stories that disappear after 24 hours. Watch trending reels from your network.

📸 ALBUMS & MEDIA
Create photo albums, organize memories, and share them with your friends.

💬 MESSAGING
Real-time chat with friends. Send text, photos, and videos instantly.

👥 GROUPS
Create or join groups based on interests. Share posts within communities.

🌍 MAP VIEW
Discover posts from your location. Connect with nearby users.

🔔 NOTIFICATIONS
Stay informed with real-time notifications for likes, comments, messages, and friend requests.

⭐ REACTIONS
Express yourself with 12 different emoji reactions including like, love, wow, sad, and angry.

🔍 SEARCH & DISCOVER
Find friends, groups, and trending content easily.

💾 SAVED POSTS
Bookmark posts to read later. Access your saved content anytime.

ShareUp respects your privacy and gives you control over your data. Customize your profile, manage privacy settings, and enjoy a safe social experience.

Download ShareUp today and start connecting!

```text

**Keywords** (100 chars max, comma-separated):

```text
social,network,friends,chat,messages,posts,reels,stories,photos,groups,reactions

```text

**Support URL**: <https://www.shareuptime.com/support>
**Marketing URL**: <https://www.shareuptime.com> (optional)

### D. What's New (Release Notes)

For version 1.0:

```text
🎉 Welcome to ShareUp!

Initial release featuring:
• News Feed with posts, comments, and reactions
• Reels and Stories for short-form content
• Photo Albums to organize memories
• Real-time Messaging
• Groups for communities
• Map View to discover nearby posts
• Search and Discovery
• Push Notifications
• Profile customization

Thank you for joining ShareUp! Report issues to <s<upport@shareuptime.co>m>

```text

---

## 🧪 Step 6: TestFlight (Beta Testing)

### A. Internal Testing

1. After upload, build appears in **TestFlight** tab (may take 10-60 minutes)
2. Add internal testers (up to 100, must be App Store Connect users)
3. Testers receive email with TestFlight link
4. Install TestFlight app from App Store
5. Open link to install beta

### B. External Testing

1. Create external testing group
2. Add beta testers (up to 10,000, any email)
3. First build requires App Review (1-2 days)
4. Subsequent builds auto-release to external testers
5. Provide beta app description and test instructions

### C. Testing Checklist

- [ ] App launches without crashes
- [ ] All features work as expected
- [ ] Network calls successful
- [ ] Images/videos load properly
- [ ] Push notifications work
- [ ] Deep links work
- [ ] No performance issues
- [ ] UI looks correct on all device sizes

---

## 🚀 Step 7: Submit for Review

### A. Build Selection

1. Go to **App Store** tab
2. Click **+ Version or Platform** → **iOS**
3. Enter version number: **1.0**
4. Under **Build**, click **Select a build**
5. Choose uploaded build

### B. Version Information

- **What's New**: Add release notes (from step 5D)
- **Promotional Text**: Optional marketing text

### C. App Review Information

- **Sign-In Required**:
  - If yes, provide demo account credentials
  - Email: <d<emo@shareuptime.co>m>
  - Password: DemoPass123!
- **Contact Information**:
  - First Name, Last Name
  - Phone Number
  - Email Address
- **Notes**:

  ```text
  This is a social media app for connecting with friends.
  
  Demo account provided has sample content (posts, friends, messages).
  
  Key features to test:
  - Create post with image
  - React to posts (like, love, wow, etc.)
  - View Reels (video content)
  - Send message in chat
  - Join a group
  
  All features require internet connection.
  Backend API: <https://www.shareuptime.com>
  ```text

### D. App Review Attachments

- Optional: Add demo video or screenshots showing app flow

### E. Content Rights

- [ ] Declare if app uses third-party content
- [ ] Declare if app has advertising identifier

### F. Submit

1. Review all information
2. Click **Add for Review**
3. Click **Submit to App Review**

---

## ⏱️ Step 8: Review Process

### Timeline

- **In Review**: 24-48 hours typically
- **Status Changes**:
  - Waiting for Review
  - In Review
  - Pending Developer Release (approved)
  - Ready for Sale (live)
  - Rejected (with reason)

### If Rejected

1. Read rejection reason carefully
2. Fix issues in code/metadata
3. Increment build number: 1 → 2
4. Archive and upload new build
5. Resubmit for review

### If Approved

1. **Pending Developer Release**: You control when to publish
   - Click **Release this version** when ready
2. **Automatic Release**: App goes live immediately after approval
3. App appears in App Store within 1-2 hours

---

## 📈 Step 9: Post-Release

### Monitor Performance

- **App Analytics**: Sales, downloads, retention
- **Crashes**: Xcode Organizer → Crashes
- **Reviews**: Respond to user reviews
- **Ratings**: Monitor ratings by region

### Update App

For version 1.1, 2.0, etc.:

1. Update version in Xcode:
   - **Version**: 1.1
   - **Build**: 2 (or auto-increment)
2. Make code changes
3. Archive and upload
4. Update release notes
5. Submit for review

---

## ⚠️ Common Issues & Solutions

### 1. Archive Not Appearing

- Ensure **Any iOS Device** selected (not simulator)
- Check code signing is configured
- Clean build folder and retry

### 2. Upload Fails

- Check bundle ID matches App Store Connect
- Verify app version is higher than previous
- Check for binary rejection email

### 3. Missing Compliance

- Export Compliance: If app uses encryption
- Most apps: "No" (uses standard iOS encryption)

### 4. Missing Icon

- Ensure icon set in `ios/shareup/Images.xcassets/AppIcon.appiconset`
- All required sizes must be present
- PNG format, no transparency

### 5. Build Takes Too Long

- Close unnecessary apps
- Check Xcode console for errors
- Ensure adequate disk space (20GB+)

---

## 📚 Additional Resources

- [App Store Review Guidelines](https://developer.apple.com/app-store/review/guidelines/)
- [App Store Connect Help](https://developer.apple.com/help/app-store-connect/)
- [TestFlight Beta Testing Guide](https://developer.apple.com/testflight/)
- [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/)

---

## 🔄 Quick Commands Reference

```bash
# Open workspace
cd ios && open shareup.xcworkspace

# Install CocoaPods dependencies
cd ios && pod install && cd ..

# Update CocoaPods
cd ios && pod update && cd ..

# Clean derived data
rm -rf ~/Library/Developer/Xcode/DerivedData

# Check certificates
security find-identity -v -p codesigning

# View Info.plist
cat ios/shareup/Info.plist

# Build from command line (optional)
xcodebuild -workspace ios/shareup.xcworkspace \
  -scheme shareup \
  -configuration Release \
  -archivePath build/shareup.xcarchive \
  archive

```text

---

**Last Updated**: October 21, 2025  
**Version**: 1.0  
**Status**: Ready for iOS Build Process  
**Note**: Requires macOS and Xcode to proceed
