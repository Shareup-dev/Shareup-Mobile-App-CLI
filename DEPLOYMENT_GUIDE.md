# 🚀 ShareUp Mobile App - Deployment Guide

Bu rehber, ShareUp mobile uygulamasının iOS ve Android platformlarına deployment sürecini açıklar.

---

## 📋 İçindekiler

1. [Ön Gereksinimler](#ön-gereksinimler)
2. [Android Deployment](#android-deployment)
3. [iOS Deployment](#ios-deployment)
4. [Store Hazırlık](#store-hazırlık)
5. [Sorun Giderme](#sorun-giderme)

---

## 🔧 Ön Gereksinimler

### Genel

- Node.js 20+ yüklü olmalı
- npm bağımlılıkları yüklenmiş olmalı: `npm install`
- React Native CLI yüklü: `npm install -g react-native-cli`

### Android

- Java JDK 11+ yüklü
- Android SDK (API Level 30+)
- Android Studio (önerilen)
- Gradle 7.0+

### iOS (macOS gerekli)

- Xcode 14+ yüklü
- CocoaPods yüklü: `sudo gem install cocoapods`
- Apple Developer Account (ücretli)
- Valid provisioning profiles

---

## 📱 Android Deployment

### Hızlı Başlangıç

```bash
cd android
./deploy-android.sh
```

Bu script otomatik olarak:
- ✅ Önceki build'leri temizler
- ✅ Release keystore oluşturur (yoksa)
- ✅ APK build eder
- ✅ AAB (Android App Bundle) oluşturur
- ✅ Build'leri `build-output/` klasörüne kopyalar

### Manuel Build

#### Debug Build

```bash
cd android
./gradlew assembleDebug
# APK: android/app/build/outputs/apk/debug/app-debug.apk
```

#### Release Build

```bash
cd android
./gradlew assembleRelease
# APK: android/app/build/outputs/apk/release/app-release.apk
```

#### Play Store Bundle

```bash
cd android
./gradlew bundleRelease
# AAB: android/app/build/outputs/bundle/release/app-release.aab
```

### Keystore Yönetimi

**İlk Kez Keystore Oluşturma:**

```bash
keytool -genkeypair -v \
    -storetype PKCS12 \
    -keystore app/my-release-key.keystore \
    -alias my-key-alias \
    -keyalg RSA \
    -keysize 2048 \
    -validity 10000
```

**⚠️ ÖNEMLİ:** Keystore dosyasını ve şifrelerini güvenli bir yerde saklayın! Bu bilgiler kaybolursa, uygulamayı güncelleyemezsiniz!

### Google Play Console Upload

1. [Google Play Console](https://play.google.com/console) 'a gidin
2. Uygulamanızı oluşturun veya seçin
3. "Production" → "Create new release"
4. AAB dosyasını yükleyin (`app-release.aab`)
5. Release notes ekleyin
6. "Review release" → "Start rollout"

---

## 🍎 iOS Deployment

### Hızlı Başlangıç

```bash
cd ios
./deploy-ios.sh
```

Bu script otomatik olarak:
- ✅ CocoaPods bağımlılıklarını yükler
- ✅ Önceki build'leri temizler
- ✅ Simulator build test eder
- ✅ Archive oluşturur
- ✅ Build'i `build-output/` klasörüne kopyalar

### Manuel Build

#### Simulator Build

```bash
cd ios
xcodebuild -workspace shareup.xcworkspace \
    -scheme shareup \
    -sdk iphonesimulator \
    -configuration Debug \
    build
```

#### Device Archive

```bash
cd ios
xcodebuild archive \
    -workspace shareup.xcworkspace \
    -scheme shareup \
    -configuration Release \
    -archivePath build/shareup.xcarchive
```

### Code Signing

**Xcode ile (Önerilen):**

1. `shareup.xcworkspace` dosyasını Xcode'da açın
2. Project navigator'da projeyi seçin
3. "Signing & Capabilities" tab'ine gidin
4. Team'inizi seçin
5. "Automatically manage signing" işaretleyin

**Manuel (advanced):**

1. [Apple Developer](https://developer.apple.com) 'da App ID oluşturun
2. Provisioning Profile oluşturun
3. Certificate indirin ve keychain'e ekleyin
4. Xcode'da profilleri seçin

### App Store Connect Upload

**Xcode ile:**

1. Xcode'u açın
2. `Product` → `Archive`
3. Archives window'u açın (`Window` → `Organizer`)
4. Archive'i seçin ve "Distribute App" tıklayın
5. "App Store Connect" seçin
6. Wizard'ı takip edin

**Command Line ile:**

```bash
xcrun altool --upload-app \
    -t ios \
    -f build/shareup.ipa \
    -u YOUR_APPLE_ID \
    -p @keychain:AC_PASSWORD
```

---

## 🏪 Store Hazırlık

### App Bilgileri

```
App Name: ShareUp
Package/Bundle ID: com.shareup
Version: 0.0.1 (ilk release)
Category: Social Networking
```

### Gerekli Asset'ler

#### Android (Google Play)

- **Icon:** 512x512px, 32-bit PNG (alpha channel ile)
- **Feature Graphic:** 1024x500px
- **Screenshots:** En az 2 adet, max 8 adet
  - Phone: 16:9 veya 9:16 aspect ratio
  - Tablet: Opsiyonel
- **Short Description:** Max 80 karakter
- **Full Description:** Max 4000 karakter
- **Privacy Policy URL:** Gerekli

#### iOS (App Store)

- **Icon:** 1024x1024px, PNG (no alpha)
- **Screenshots:** Her cihaz boyutu için
  - iPhone 6.7": 1290x2796px
  - iPhone 6.5": 1242x2688px
  - iPhone 5.5": 1242x2208px
  - iPad Pro 12.9": 2048x2732px
- **App Preview Video:** Opsiyonel, max 30 saniye
- **Description:** Max 4000 karakter
- **Keywords:** Max 100 karakter
- **Privacy Policy URL:** Gerekli

### Store Listing Önerileri

**Title (EN):**
```
ShareUp - Social Network & Chat
```

**Short Description (EN):**
```
Connect, share, and chat with friends. Share posts, reels, stories, and more!
```

**Full Description (EN):**
```
ShareUp is a modern social networking app that brings people together. Share your moments, connect with friends, and stay updated with what matters to you.

KEY FEATURES:
✨ Posts & Feed - Share your thoughts and experiences
📹 Reels - Create and watch short videos
📸 Stories - Share moments that disappear after 24 hours
💬 Real-time Messaging - Chat with friends instantly
👥 Groups - Create and join communities
🎭 Reactions - Express yourself with animated reactions
📱 Albums - Organize and share your photos
🔍 Search - Find friends and content easily
🌍 Map View - Discover nearby activities
🎁 Swap - Trade items with the community

PRIVACY & SECURITY:
🔒 Secure authentication
🛡️ Privacy controls
🔐 End-to-end encrypted messages

Join ShareUp today and be part of a growing community!
```

**Keywords (iOS):**
```
social network, chat, messaging, posts, reels, stories, groups, friends, share, connect
```

### Privacy Policy

Uygulamanız için bir Privacy Policy hazırlamanız GEREKLİDİR. Template:

```
https://www.privacypolicygenerator.info/
```

### Terms of Service

Terms of Service de hazırlamanız önerilir.

---

## 🔍 Sorun Giderme

### Android

#### Build Hatası: "SDK not found"

```bash
# Android SDK path'ini ayarlayın
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

#### Build Hatası: "Gradle daemon"

```bash
cd android
./gradlew --stop
./gradlew clean
```

#### APK çok büyük

- Proguard/R8 etkinleştirin
- Unused resources silin
- ABI split kullanın

### iOS

#### Pod Install Hatası

```bash
cd ios
pod deintegrate
pod cache clean --all
pod install
```

#### Code Signing Hatası

1. Xcode → Preferences → Accounts → Download Manual Profiles
2. Project Settings → Clear derived data
3. Team seçimi yapın

#### Archive Hatası

```bash
# Clean build folder
rm -rf ~/Library/Developer/Xcode/DerivedData
xcodebuild clean
```

### Genel

#### Metro Bundler Sorunları

```bash
# Cache temizle
npm start -- --reset-cache

# Node modules yeniden yükle
rm -rf node_modules
npm install
```

#### Native Module Hatası

```bash
# iOS
cd ios && pod install && cd ..

# Android
cd android && ./gradlew clean && cd ..
```

---

## 📊 Build Boyutları (Ortalama)

| Platform | Debug | Release | Store |
|----------|-------|---------|-------|
| **Android APK** | ~45 MB | ~35 MB | - |
| **Android AAB** | - | - | ~25 MB |
| **iOS IPA** | ~60 MB | ~40 MB | ~30 MB |

---

## 🔗 Faydalı Linkler

### Android

- [Google Play Console](https://play.google.com/console)
- [Android Developer Docs](https://developer.android.com)
- [React Native Android Guide](https://reactnative.dev/docs/signed-apk-android)

### iOS

- [App Store Connect](https://appstoreconnect.apple.com)
- [Apple Developer Portal](https://developer.apple.com)
- [TestFlight](https://developer.apple.com/testflight/)
- [React Native iOS Guide](https://reactnative.dev/docs/publishing-to-app-store)

### Tools

- [Fastlane](https://fastlane.tools/) - Build automation
- [App Icon Generator](https://appicon.co/) - Icon generation
- [Screenshot Framer](https://screenshots.pro/) - Store screenshots

---

## 📞 Destek

Sorun yaşarsanız:

1. Build loglarını kontrol edin
2. React Native documentation bakın
3. Stack Overflow'da arayın
4. GitHub Issues açın

---

## ✅ Deployment Checklist

### Pre-Deployment

- [ ] Tüm testler geçti
- [ ] Version number güncellendi
- [ ] Release notes hazırlandı
- [ ] Screenshots hazırlandı
- [ ] App icons hazırlandı
- [ ] Privacy policy hazırlandı
- [ ] Terms of service hazırlandı

### Android

- [ ] Release keystore oluşturuldu ve kaydedildi
- [ ] gradle.properties yapılandırıldı
- [ ] ProGuard rules kontrol edildi
- [ ] AAB oluşturuldu
- [ ] APK test edildi
- [ ] Google Play Console hesabı hazır
- [ ] Store listing tamamlandı

### iOS

- [ ] Apple Developer hesabı aktif
- [ ] App ID oluşturuldu
- [ ] Provisioning profiles hazır
- [ ] Code signing yapılandırıldı
- [ ] Archive oluşturuldu
- [ ] TestFlight test edildi
- [ ] App Store Connect listing tamamlandı
- [ ] App Review bilgileri hazırlandı

---

**Son Güncelleme:** Kasım 2025  
**Version:** 1.0.0  
**Hazırlayan:** ShareUp Development Team
