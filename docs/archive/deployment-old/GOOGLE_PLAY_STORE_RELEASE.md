# Google Play Store Release Guide - ShareUp Mobile App

## 📋 Pre-Release Checklist

### ✅ Completed Items

- [x] Metro bundler working (<http://localhost:8081>)
- [x] All features integrated (Reactions, Reels, Albums, Comments, etc.)
- [x] Navigation system complete (82 routes)
- [x] Android build configuration validated
- [x] Release signing config prepared
- [x] AndroidManifest.xml configured with permissions
- [x] Deep linking configured (shareup://, <https://www.shareuptime.co>m)

### 📱 App Information

- **Package Name**: `com.shareup`
- **Version Code**: 1
- **Version Name**: 1.0
- **Min SDK**: 21 (Android 5.0 Lollipop)
- **Target SDK**: 30 (Android 11)
- **Compile SDK**: 30

---

## 🔐 Step 1: Generate Release Keystore

### Option A: Create New Keystore (Production)

```bash
cd android/app

# Generate new keystore with strong password
keytool -genkeypair -v \
  -storetype PKCS12 \
  -keystore shareup-key.keystore \
  -alias shareup-alias \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000 \
  -storepass YOUR_STRONG_PASSWORD \
  -keypass YOUR_STRONG_PASSWORD \
  -dname "CN=ShareUp, OU=Mobile, O=ShareUp Inc, L=City, ST=State, C=US"

```text

#### ⚠️ CRITICAL: Replace passwords in `android/gradle.properties`:

```properties
MYAPP_UPLOAD_STORE_FILE=shareup-key.keystore
MYAPP_UPLOAD_KEY_ALIAS=shareup-alias
MYAPP_UPLOAD_STORE_PASSWORD=YOUR_STRONG_PASSWORD
MYAPP_UPLOAD_KEY_PASSWORD=YOUR_STRONG_PASSWORD

```text

### Option B: Use Existing Credentials (Currently Configured)

```properties
# Current configuration in android/gradle.properties:
MYAPP_UPLOAD_STORE_FILE=shareup-key.keystore
MYAPP_UPLOAD_KEY_ALIAS=shareup-alias
MYAPP_UPLOAD_STORE_PASSWORD=123456  # ⚠️ CHANGE THIS!
MYAPP_UPLOAD_KEY_PASSWORD=123456     # ⚠️ CHANGE THIS!

```text

#### 🔒 Security Recommendations:

1. **NEVER** commit keystore file to git
2. Add to `.gitignore`: `*.keystore`
3. Store keystore in secure location (1Password, AWS Secrets Manager, etc.)
4. Use strong passwords (min 16 characters, mixed case, numbers, symbols)
5. Backup keystore - if lost, you cannot update your app!

---

## 🏗️ Step 2: Build Release APK/AAB

### Clean Build

```bash
cd android
./gradlew clean
cd ..

```text

### Build Release AAB (Android App Bundle - Recommended for Play Store)

```bash
cd android
./gradlew bundleRelease

```text

**Output**: `android/app/build/outputs/bundle/release/app-release.aab`

### Build Release APK (For direct distribution)

```bash
cd android
./gradlew assembleRelease

```text

**Output**: `android/app/build/outputs/apk/release/app-release.apk`

### Verify Signing

```bash
# For AAB
jarsigner -verify -verbose -certs android/app/build/outputs/bundle/release/app-release.aab

# For APK
jarsigner -verify -verbose -certs android/app/build/outputs/apk/release/app-release.apk

```text

---

## 📊 Step 3: Test Release Build Locally

### Install on Device/Emulator

```bash
# Install APK
adb install android/app/build/outputs/apk/release/app-release.apk

# Or use bundletool for AAB testing
bundletool build-apks --bundle=android/app/build/outputs/bundle/release/app-release.aab \
  --output=shareup.apks \
  --ks=android/app/shareup-key.keystore \
  --ks-pass=pass:YOUR_PASSWORD \
  --ks-key-alias=shareup-alias \
  --key-pass=pass:YOUR_PASSWORD

bundletool install-apks --apks=shareup.apks

```text

### Test Checklist

- [ ] App launches successfully
- [ ] Login/SignUp flow works
- [ ] NewsFeed loads posts
- [ ] Can create post with image
- [ ] Reactions work (like, love, wow, etc.)
- [ ] Reels video playback works
- [ ] Albums feature functional
- [ ] Comments system works
- [ ] Messages/Chat works
- [ ] Groups functionality works
- [ ] Profile screen loads
- [ ] Deep links work (shareup://, https://)
- [ ] Push notifications work
- [ ] Camera/Image picker works
- [ ] No crashes during navigation

---

## 🎮 Step 4: Google Play Console Setup

### A. Create Developer Account

1. Go to <https://play.google.com/console>
2. Pay one-time $25 registration fee
3. Complete account verification (can take 1-2 days)

### B. Create New App

1. Click "Create app"
2. Fill details:
   - **App name**: ShareUp
   - **Default language**: English (US)
   - **App or game**: App
   - **Free or paid**: Free
3. Accept Developer Program Policies
4. Click "Create app"

### C. Store Listing

Navigate to **Dashboard → Store presence → Main store listing**

#### Required Information

- **App name**: ShareUp
- **Short description** (80 chars max):

  ```text
  Connect, share, and engage with friends through posts, reels, and stories.
  ```text

- **Full description** (4000 chars max):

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

#### Screenshots (Required)

**Phone screenshots** (min 2, max 8):

- 1080x1920 pixels (9:16 aspect ratio)
- PNG or JPEG format
- Screenshots needed:
  1. Login screen
  2. News Feed
  3. Post with reactions
  4. Reels screen
  5. Messages/Chat
  6. User Profile
  7. Groups screen
  8. Create Post screen

**Tablet screenshots** (optional but recommended):

- 2048x2732 pixels (3:4 aspect ratio)

#### Feature Graphic (Required)

- 1024x500 pixels
- PNG or JPEG format
- Shows app name/logo and key features

#### App Icon (Required)

- 512x512 pixels
- PNG format, 32-bit
- Transparent background not allowed

#### Promo Video (Optional)

- YouTube URL
- 30-120 seconds
- Shows app features

### D. App Content

Navigate to **Dashboard → Policy → App content**

Complete all sections:

1. **Privacy Policy**: Add URL (required for apps accessing personal data)
   - Example: <https://www.shareuptime.com/privacy-policy>

1. **App access**:
   - If login required: "App requires account login"
   - Provide demo credentials for Google review team

1. **Ads**:
   - Select if app contains ads

1. **Content rating**:
   - Complete questionnaire
   - Expected rating: PEGI 3, ESRB Everyone

1. **Target audience**:
   - Age group: 13+ (social media apps)

1. **Data safety**:
   - Data collection: Yes (user profile, posts, messages)
   - Data sharing: Specify if shared with third parties
   - Security practices: Encryption in transit

### E. Production Release

Navigate to **Dashboard → Release → Production**

1. Click "Create new release"
2. **App signing by Google Play**: Recommended
   - Let Google manage app signing
   - Upload your release AAB

1. **Release name**: 1.0 (1)
2. **Release notes**:

   ```text
   🎉 Welcome to ShareUp v1.0!
   
   Initial release featuring:
   • News Feed with posts, comments, and reactions
   • Reels and Stories
   • Photo Albums
   • Real-time Messaging
   • Groups
   • Map View
   • Search and Discovery
   • Notifications
   • Profile customization
   
   Thank you for joining ShareUp! Report any issues to <s<upport@shareuptime.co>m>
   ```text

1. Upload AAB: `android/app/build/outputs/bundle/release/app-release.aab`
2. Click "Save" → "Review release" → "Start rollout to Production"

---

## 🧪 Step 5: Testing (Before Production)

### Internal Testing (Recommended First Step)

1. Go to **Release → Testing → Internal testing**
2. Create release (same process as production)
3. Add internal testers (email list)
4. Testers receive email with opt-in link
5. Test thoroughly before production release

### Closed Testing (Alpha/Beta)

1. Go to **Release → Testing → Closed testing**
2. Create track (alpha or beta)
3. Add testers or create email list
4. Can have up to 100 testers in alpha, unlimited in beta

### Open Testing (Public Beta)

1. Go to **Release → Testing → Open testing**
2. Anyone with link can join
3. Good for wider testing before production

---

## 📈 Step 6: Post-Release

### Monitor Metrics

- **Dashboard → Statistics**: Downloads, installs, ratings
- **Dashboard → Vitals**: Crash reports, ANRs, battery usage
- **Dashboard → Ratings and reviews**: User feedback

### Update Release

For version 1.1, 2.0, etc.:

1. Update `versionCode` and `versionName` in `android/app/build.gradle`:

   ```gradle
   versionCode 2
   versionName "1.1"
   ```text

1. Rebuild AAB/APK
2. Upload to Production or Testing track
3. Add release notes
4. Rollout update

---

## ⚠️ Common Issues & Solutions

### 1. Build Fails

```bash
# Clean and rebuild
cd android
./gradlew clean
./gradlew bundleRelease --stacktrace

```text

### 2. Keystore Issues

- Verify keystore exists: `ls android/app/*.keystore`
- Check gradle.properties has correct paths
- Verify passwords match

### 3. App Not Installing

- Check device has enough space
- Enable "Unknown sources" for APK installs
- Use `adb logcat` to see error logs

### 4. Upload Rejected

- Ensure AAB is properly signed
- Check no debug signatures
- Verify package name matches console app

### 5. Review Rejected

- Provide accurate app description
- Complete all policy forms
- Respond to reviewer feedback promptly

---

## 📚 Additional Resources

- [React Native Signed APK Android](https://reactnative.dev/docs/signed-apk-android)
- [Google Play Console Help](https://support.google.com/googleplay/android-developer)
- [Android App Bundle](https://developer.android.com/guide/app-bundle)
- [Play Console Publishing Guide](https://support.google.com/googleplay/android-developer/answer/9859751)

---

## 🔄 Quick Commands Reference

```bash
# Generate keystore
keytool -genkeypair -v -storetype PKCS12 -keystore android/app/shareup-key.keystore \
  -alias shareup-alias -keyalg RSA -keysize 2048 -validity 10000

# Clean build
cd android && ./gradlew clean && cd ..

# Build release AAB
cd android && ./gradlew bundleRelease && cd ..

# Build release APK
cd android && ./gradlew assembleRelease && cd ..

# Install APK
adb install android/app/build/outputs/apk/release/app-release.apk

# Verify signing
jarsigner -verify -verbose -certs android/app/build/outputs/bundle/release/app-release.aab

# View build outputs
ls -lh android/app/build/outputs/bundle/release/
ls -lh android/app/build/outputs/apk/release/

```text

---

**Last Updated**: October 21, 2025  
**Version**: 1.0  
**Status**: Ready for Release Build
