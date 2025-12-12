# ShareUp Mobile App - Deployment Guide 🚀

**Last Updated**: November 9, 2025  
**Version**: 1.0.0  
**Target Platforms**: Android (Google Play Store), iOS (Apple App Store)

---

## 📋 Prerequisites

### Required Tools & Accounts

#### For Android:
- ✅ Google Play Developer account ($25 one-time fee)
- ✅ Android keystore file (`shareup-key.keystore`) - **CREATED** ✓
- ✅ Keystore passwords - **CONFIGURED** (Fy@260177) ✓
- ✅ GitHub repository access with Secrets permissions

#### For iOS:
- ⚠️ Apple Developer account ($99/year) - **REQUIRED**
- ⚠️ Mac with Xcode 15+ - **REQUIRED FOR LOCAL BUILD**
- ⚠️ Apple certificates & provisioning profiles - **NEED SETUP**
- ✅ CocoaPods installed (or use GitHub Actions with macOS runner)

---

## 🤖 Android Deployment

### Step 1: Verify Local Keystore Setup

The production keystore has been created at:

```text
/android/app/shareup-key.keystore

```text

#### Keystore Details:
- **File**: `shareup-key.keystore`
- **Alias**: `shareup-alias`
- **Algorithm**: RSA 2048-bit
- **Validity**: 10,000 days
- **Password**: Configured in `android/gradle.properties` (git-ignored)

#### Verify keystore:

```bash
keytool -list -v -keystore android/app/shareup-key.keystore -alias shareup-alias
# Password: Fy@260177

```text

### Step 2: Configure GitHub Secrets for CI/CD

Go to: **GitHub Repository** → **Settings** → **Secrets and variables** → **Actions**

Add the following secrets:

#### 1. Encode keystore to base64:

```bash
base64 android/app/shareup-key.keystore > keystore.b64
# Copy the content of keystore.b64

```bash

#### 2. Add these secrets:

| Secret Name | Value | Description |

|-------------|-------|-------------|

| `ANDROID_KEYSTORE_BASE64` | *(base64 encoded keystore)* | Base64 encoded shareup-key.keystore |

| `ANDROID_KEY_ALIAS` | `shareup-alias` | Keystore alias |

| `ANDROID_STORE_PASSWORD` | `Fy@260177` | Keystore password |

| `ANDROID_KEY_PASSWORD` | `Fy@260177` | Key password (same as store) |

### Step 3: Build Locally (Optional - for testing)

#### Build Release APK:

```bash
cd android
./gradlew clean
./gradlew assembleRelease

# Output: android/app/build/outputs/apk/release/app-release.apk

```text

#### Build App Bundle (AAB) - Recommended for Play Store:

```bash
cd android
./gradlew bundleRelease

# Output: android/app/build/outputs/bundle/release/app-release.aab

```text

#### Using npm scripts:

```bash
npm run android:clean
npm run android:build    # APK
npm run android:bundle   # AAB (Play Store recommended)

```text

### Step 4: Deploy via GitHub Actions (Automated)

#### Trigger manual deployment:
1. Go to: **GitHub Repository** → **Actions** → **Build and Deploy**
2. Click **Run workflow**
3. Select platform: `android` or `both`
4. Click **Run workflow**

#### Or create a release tag:

```bash
git tag -a v1.0.0 -m "Release version 1.0.0"
git push origin v1.0.0

```bash

GitHub Actions will automatically:
- Build release APK
- Build App Bundle (AAB)
- Create GitHub Release with artifacts

### Step 5: Upload to Google Play Console

1. **Go to**: <https://play.google.com/console>
2. **Create app** (first time only):
   - App name: **ShareUp**
   - Default language: Turkish (or English)
   - App type: Application
   - Free or Paid: Free
3. **Upload AAB**:
   - Go to **Production** → **Create new release**
   - Upload `app-release.aab` from GitHub Actions artifacts
   - Add release notes
4. **Complete store listing**:
   - App description (short & full)
   - Screenshots (phone, tablet - min 2 required)
   - App icon (512x512 PNG)
   - Feature graphic (1024x500 PNG)
5. **Content rating questionnaire**
6. **Pricing & distribution**: Select countries
7. **Submit for review**

**First review**: 1-7 days  
**Updates**: Usually within 24 hours

---

## 🍎 iOS Deployment

### Step 1: Setup Apple Developer Account

1. **Enroll** at: <https://developer.apple.com/programs/>
2. **Cost**: $99/year
3. **Wait for approval**: 24-48 hours

### Step 2: Create Certificates & Provisioning Profiles

#### A. Install Xcode:

```bash
# Requires macOS - install from App Store
xcode-select --install

```bash

#### B. Create App ID:
1. Go to: <https://developer.apple.com/account/resources/identifiers>
2. Click **+** → **App IDs**
3. **Description**: ShareUp Mobile
4. **Bundle ID**: `com.shareup.mobile` (or your registered ID)
5. Enable capabilities: Push Notifications, Sign in with Apple (if needed)

#### C. Create Distribution Certificate:

```bash
# Generate CSR (Certificate Signing Request)
# Keychain Access → Certificate Assistant → Request from CA
# Save as: shareup.certSigningRequest

```text

1. Upload CSR to Apple Developer Portal
2. Download certificate: `distribution.cer`
3. Double-click to install in Keychain

#### D. Create Provisioning Profile:
1. Go to: <https://developer.apple.com/account/resources/profiles>
2. Click **+** → **App Store**
3. Select your App ID
4. Select Distribution Certificate
5. Download and double-click to install

### Step 3: Configure Xcode Project

#### Open project:

```bash
cd ios
open shareup.xcworkspace  # Use .xcworkspace, NOT .xcodeproj

```bash

#### In Xcode:
1. Select `shareup` project in left panel
2. Select **shareup** target
3. **Signing & Capabilities** tab:
   - Uncheck **Automatically manage signing**
   - **Team**: Select your Apple Developer team
   - **Provisioning Profile**: Select the profile you created
4. **Build Settings** tab:
   - Search for "code signing"
   - **Code Signing Identity**: iOS Distribution
   - **Development Team**: Your team ID

### Step 4: Install Dependencies

```bash
cd ios
pod install
# Or use npm script:
npm run ios:pods

```bash

### Step 5: Build & Archive (Local)

#### In Xcode:
1. **Product** → **Scheme** → Select **shareup**
2. **Product** → **Destination** → **Any iOS Device (arm64)**
3. **Product** → **Archive**
4. Wait for build (5-15 minutes first time)
5. **Organizer** window opens → Click **Distribute App**
6. Select **App Store Connect**
7. Follow wizard to upload

#### Or use command line:

```bash
cd ios
xcodebuild archive \
  -workspace shareup.xcworkspace \
  -scheme shareup \
  -configuration Release \
  -archivePath build/shareup.xcarchive

xcodebuild -exportArchive \
  -archivePath build/shareup.xcarchive \
  -exportPath build \
  -exportOptionsPlist exportOptions.plist

```text

### Step 6: Upload to App Store Connect

1. **Go to**: <https://appstoreconnect.apple.com>
2. **My Apps** → **+** → **New App**
3. **Fill details**:
   - Platform: iOS
   - Name: ShareUp
   - Primary Language: English (or Turkish)
   - Bundle ID: Select from dropdown
   - SKU: com.shareup.mobile
4. **App Information**: Description, categories, etc.
5. **Pricing**: Free (or set price)
6. **Prepare for Submission**:
   - Build: Select uploaded build (appears after upload)
   - Screenshots: iPhone 6.7", 6.5" (required)
   - App icon: 1024x1024 PNG (no transparency)
   - Privacy policy URL (required)
7. **Submit for Review**

**First review**: 1-7 days  
**Updates**: 24-48 hours

### Step 7: Configure GitHub Actions Secrets (iOS)

Export certificate & provisioning profile:

```bash
# Export certificate from Keychain as .p12
# Keychain → Right-click certificate → Export
# Save as: distribution.p12 (set password)

# Base64 encode
base64 -i distribution.p12 -o certificate.b64
base64 -i ShareUp_AppStore.mobileprovision -o provisioning.b64

```text

#### Add GitHub Secrets:

| Secret Name | Value | Description |

|-------------|-------|-------------|

| `IOS_CERTIFICATE_BASE64` | *(base64 .p12)* | Distribution certificate |

| `IOS_CERTIFICATE_PASSWORD` | *(your password)* | P12 file password |

| `IOS_PROVISIONING_PROFILE_BASE64` | *(base64 .mobileprovision)* | Provisioning profile |

---

## 🔄 CI/CD Automated Deployment

### Workflow File
`.github/workflows/build-deploy.yml`

### Trigger Options

#### 1. Manual Trigger:
- GitHub → Actions → Build and Deploy → Run workflow
- Select platform: `android`, `ios`, or `both`

#### 2. Tag-based Release:

```bash
git tag -a v1.0.0 -m "Release 1.0.0"
git push origin v1.0.0

```bash

#### 3. Branch Push (if configured):

```bash
git push origin main  # or release branch

```bash

### What CI/CD Does

#### For Android:
1. ✅ Setup Node.js and dependencies
2. ✅ Setup Java 11 and Gradle
3. ✅ Decode keystore from GitHub Secret
4. ✅ Build debug APK (for testing)
5. ✅ Build release APK
6. ✅ Build App Bundle (AAB)
7. ✅ Upload artifacts to GitHub
8. ✅ Create GitHub Release (if tag)

#### For iOS:
1. ✅ Setup Node.js and Ruby
2. ✅ Install CocoaPods dependencies
3. ✅ Build iOS archive
4. ✅ Export IPA file
5. ✅ Upload to artifacts
6. ⚠️ Manual upload to App Store still required (or use Fastlane)

---

## 📱 Version Management

### Current Version: 1.0.0

#### Files to update for new version:

1. **package.json**

```json
{
  "version": "1.0.0"
}

```json

1. **app.json**

```json
{
  "version": "1.0.0"
}

```json

1. **Android**: `android/app/build.gradle`

```gradle
defaultConfig {
    versionCode 1        // Increment for each release
    versionName "1.0.0"  // Semantic version
}

```text

1. **iOS**: Update in Xcode
   - Open `ios/shareup.xcworkspace`
   - Select target → General
   - **Version**: 1.0.0
   - **Build**: 1 (increment for each upload)

#### Versioning Strategy:
- **Major.Minor.Patch** (e.g., 1.0.0)
- **Major**: Breaking changes
- **Minor**: New features
- **Patch**: Bug fixes

---

## 🧪 Pre-Deployment Checklist

### Code Quality
- [ ] All tests passing (`npm test` - or skip if CI allows)
- [ ] Lint passes (`npm run lint` - 0 errors OK)
- [ ] No console.log statements in production code
- [ ] Environment config verified (`app/config/settings.js`)

### Build Verification
- [ ] Debug build works (`npm run android` / `npm run ios`)
- [ ] Release build works locally
- [ ] App icon displays correctly
- [ ] Splash screen loads
- [ ] Deep links configured (if applicable)

### Functionality Testing
- [ ] Login/signup flows work
- [ ] API calls reach production backend (https://www.shareuptime.com)
- [ ] Camera/media permissions work
- [ ] Push notifications work (if configured)
- [ ] All major features tested on physical device

### Store Requirements
- [ ] App name unique and available
- [ ] Screenshots prepared (various device sizes)
- [ ] App description written (short & long)
- [ ] Privacy policy URL ready
- [ ] Content rating completed
- [ ] All required assets uploaded (icon, feature graphic, etc.)

### Security
- [ ] Keystore passwords in Secrets (not in code)
- [ ] API keys in environment variables
- [ ] No sensitive data in repository
- [ ] HTTPS enforced for all API calls

---

## 🐛 Troubleshooting

### Android Issues

#### "Could not get unknown property 'MYAPP_UPLOAD_STORE_PASSWORD'"

```bash
# Ensure passwords are in android/gradle.properties (git-ignored)
echo "MYAPP_UPLOAD_STORE_PASSWORD=Fy@260177" >> android/gradle.properties
echo "MYAPP_UPLOAD_KEY_PASSWORD=Fy@260177" >> android/gradle.properties

```text

#### "Execution failed for task ':app:validateSigningRelease'"
- Verify keystore file exists: `android/app/shareup-key.keystore`
- Check keystore password is correct
- Run: `keytool -list -v -keystore android/app/shareup-key.keystore`

#### Gradle build fails

```bash
cd android
./gradlew clean
./gradlew --stop  # Stop daemon
./gradlew assembleRelease --stacktrace

```text

### iOS Issues

#### "Code signing is required"
- Ensure provisioning profile is installed
- Check Xcode → Preferences → Accounts → Your Apple ID
- Download Manual Profiles

#### "No suitable application records were found"
- Create App ID in Apple Developer Portal first
- Bundle ID must match exactly

#### CocoaPods errors

```bash
cd ios
rm -rf Pods Podfile.lock
pod install --repo-update

```bash

#### Archive fails
- Clean build folder: **Product** → **Clean Build Folder** (Cmd+Shift+K)
- Delete DerivedData: `rm -rf ~/Library/Developer/Xcode/DerivedData`

---

## 📞 Support & Resources

### Official Documentation
- **React Native**: <https://reactnative.dev/docs/signed-apk-android>
- **Google Play Console**: <https://support.google.com/googleplay/android-developer>
- **App Store Connect**: <https://developer.apple.com/app-store-connect/>
- **Fastlane** (advanced): <https://fastlane.tools/>

### Internal Documentation
- [README.md](./README.md) - Project overview
- [SECURITY.md](./docs/SECURITY.md) - Security guidelines
- [Copilot Instructions](./.github/copilot-instructions.md) - Development guide

### Team Contacts
- **Repository**: <https://github.com/Shareup-dev/Shareup-Mobile-App-CLI>
- **Backend**: <https://www.shareuptime.com>

---

## ✅ Deployment Status

| Platform | Status | Version | Last Deploy | Store Link |

|----------|--------|---------|-------------|------------|

| Android | ⚠️ Ready (Secrets needed) | 1.0.0 | Pending | - |

| iOS | ⚠️ Ready (Certificates needed) | 1.0.0 | Pending | - |

#### Next Actions:
1. ✅ Android keystore created
2. ⚠️ Add GitHub Secrets (Android)
3. ⚠️ Setup Apple Developer account
4. ⚠️ Create iOS certificates
5. ⚠️ First deployment to stores

---

**Prepared by**: ShareUp Development Team  
**Date**: November 9, 2025  
**Status**: Production Ready 🚀
