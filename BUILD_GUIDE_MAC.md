# 🍎 Mac'te ShareUp Build Rehberi

## ✅ Ön Gereksinimler

### 1. Sistem Gereksinimleri

- macOS 12.0 veya üzeri
- 8GB+ RAM
- 10GB+ boş disk alanı

### 2. Geliştirme Araçları

#### Node.js ve npm

```bash
# Homebrew ile kurulum (önerilen)
brew install node@20

# Versiyonu kontrol et
node --version  # 20.x.x olmalı
npm --version   # 10.x.x olmalı
```

#### Xcode (iOS için)

```bash
# App Store'dan Xcode 14+ kur

# Command Line Tools kur
xcode-select --install

# Lisansı kabul et
sudo xcodebuild -license accept

# Versiyonu kontrol et
xcodebuild -version  # Xcode 14.0+
```

#### CocoaPods (iOS için)

```bash
# Ruby gem ile kur
sudo gem install cocoapods

# Versiyonu kontrol et
pod --version  # 1.11.0+
```

#### Android Studio (Android için)

```bash
# Android Studio'yu indir
# https://developer.android.com/studio

# SDK Manager'dan şunları kur:
# - Android SDK Platform 31 (API Level 31)
# - Android SDK Build-Tools 31.0.0
# - Android Emulator
# - Android SDK Platform-Tools
```

#### JDK 11 (Android için)

```bash
# Homebrew ile kur
brew install openjdk@11

# Path'e ekle
echo 'export PATH="/opt/homebrew/opt/openjdk@11/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc

# Versiyonu kontrol et
java -version  # 11.x.x olmalı
```

## 📥 Proje Kurulumu

### 1. Depoyu Klonla

```bash
git clone https://github.com/Shareup-dev/Shareup-Mobile-App-CLI.git
cd Shareup-Mobile-App-CLI
```

### 2. Node Bağımlılıklarını Kur

```bash
# Clean install (önerilen)
npm ci

# Veya normal install
npm install
```

### 3. iOS Bağımlılıklarını Kur

```bash
# CocoaPods bağımlılıklarını kur
cd ios
pod install
cd ..

# Veya npm script ile
npm run ios:pods
```

### 4. Android Ortamını Hazırla

```bash
# ANDROID_HOME ortam değişkenini ayarla
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/platform-tools

# ~/.zshrc veya ~/.bash_profile'a ekle
echo 'export ANDROID_HOME=$HOME/Library/Android/sdk' >> ~/.zshrc
echo 'export PATH=$PATH:$ANDROID_HOME/emulator' >> ~/.zshrc
echo 'export PATH=$PATH:$ANDROID_HOME/platform-tools' >> ~/.zshrc
source ~/.zshrc
```

## 🚀 Projeyi Çalıştırma

### Metro Bundler'ı Başlat

```bash
# Yeni terminal penceresi aç
npm start

# Veya cache temizleyerek
npm start -- --reset-cache
```

### iOS'ta Çalıştır

```bash
# Yeni terminal penceresi aç (Metro çalışırken)
npm run ios

# Belirli simulator için
npm run ios -- --simulator="iPhone 14 Pro"

# Veya Xcode ile
# 1. ios/shareup.xcworkspace dosyasını Xcode'da aç
# 2. Simulator seç (üst menüden)
# 3. Play butonuna bas (⌘R)
```

### Android'de Çalıştır

```bash
# Android emulator'ü başlat
# Android Studio > AVD Manager > Play butonuna tıkla

# Veya komut satırından
emulator -avd Pixel_5_API_31

# Yeni terminal penceresi aç (Metro çalışırken)
npm run android
```

## 🏗️ Production Build

### iOS Build

#### Development Build

```bash
# Simulator için build
npm run ios
```

#### Release Build (App Store için)

```bash
# 1. Xcode'u aç
open ios/shareup.xcworkspace

# 2. Xcode'da:
# - Signing & Capabilities > Team seç
# - Product > Archive
# - Distribute App > App Store Connect
# - Upload

# 3. App Store Connect'te:
# - TestFlight için otomatik yüklenecek
# - Release için manuel onay gerekli
```

### Android Build

#### Debug Build

```bash
cd android
./gradlew assembleDebug
cd ..

# APK location:
# android/app/build/outputs/apk/debug/app-debug.apk
```

#### Release Build

```bash
# 1. Keystore oluştur (ilk kez için)
keytool -genkeypair -v -keystore android/app/my-release-key.keystore \
  -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000

# 2. android/gradle.properties dosyasına ekle:
# MYAPP_RELEASE_STORE_FILE=my-release-key.keystore
# MYAPP_RELEASE_KEY_ALIAS=my-key-alias
# MYAPP_RELEASE_STORE_PASSWORD=*****
# MYAPP_RELEASE_KEY_PASSWORD=*****

# 3. Release APK build et
cd android
./gradlew assembleRelease
cd ..

# APK location:
# android/app/build/outputs/apk/release/app-release.apk

# 4. Play Store bundle build et
cd android
./gradlew bundleRelease
cd ..

# Bundle location:
# android/app/build/outputs/bundle/release/app-release.aab
```

## 🧪 Test ve Lint

### Testleri Çalıştır

```bash
# Tüm testleri çalıştır
npm test

# Watch modunda
npm test -- --watch

# Coverage raporu
npm test -- --coverage
```

### Lint Kontrolü

```bash
# ESLint çalıştır
npm run lint

# Prettier kontrolü
npx prettier --check "app/**/*.{js,jsx,ts,tsx}"

# Prettier ile düzelt
npx prettier --write "app/**/*.{js,jsx,ts,tsx}"
```

### Route Validation

```bash
# Navigation route'larını kontrol et
npm run check-routes
```

## 🐛 Yaygın Sorunlar ve Çözümler

### iOS Build Hataları

#### "Pod install failed"

```bash
# Pod cache'i temizle
cd ios
pod deintegrate
pod cache clean --all
pod install
cd ..
```

#### "Build Failed - Module not found"

```bash
# Node modules ve pods'u temizle
rm -rf node_modules
rm -rf ios/Pods
npm ci
cd ios && pod install && cd ..
```

#### "Signing Certificate Error"

```bash
# Xcode'da:
# - Signing & Capabilities
# - Team dropdown'dan Apple ID seç
# - "Automatically manage signing" seç
```

### Android Build Hataları

#### "SDK location not found"

```bash
# android/local.properties oluştur
echo "sdk.dir=$HOME/Library/Android/sdk" > android/local.properties
```

#### "Gradle build failed"

```bash
# Gradle cache'i temizle
cd android
./gradlew clean
rm -rf .gradle
cd ..

# Tekrar build et
cd android && ./gradlew assembleDebug && cd ..
```

#### "ANDROID_HOME not set"

```bash
# Ortam değişkenlerini ayarla (yukarıda açıklandığı gibi)
export ANDROID_HOME=$HOME/Library/Android/sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

### Metro Bundler Hataları

#### "Port 8081 already in use"

```bash
# Port'u temizle
lsof -ti:8081 | xargs kill -9

# Metro'yu yeniden başlat
npm start
```

#### "Unable to resolve module"

```bash
# Cache'i temizle
npm start -- --reset-cache

# Veya watchman kullanıyorsan
watchman watch-del-all
npm start -- --reset-cache
```

## 📱 Emulator/Simulator Kurulumu

### iOS Simulator

```bash
# Xcode ile otomatik gelir
# Simulator listesi:
xcrun simctl list devices

# Simulator başlat
open -a Simulator
```

### Android Emulator

```bash
# Android Studio > AVD Manager
# Create Virtual Device > Pixel 5 > API 31 > Finish

# Komut satırından liste
emulator -list-avds

# Başlat
emulator -avd Pixel_5_API_31
```

## 🎯 Build Checklist

### iOS Build Öncesi

- [ ] macOS 12.0+
- [ ] Xcode 14+ kurulu
- [ ] CocoaPods kurulu
- [ ] `npm ci` çalıştırıldı
- [ ] `cd ios && pod install` çalıştırıldı
- [ ] Apple Developer hesabı bağlandı (device/store için)
- [ ] Signing certificate ayarlandı

### Android Build Öncesi

- [ ] JDK 11 kurulu
- [ ] Android Studio kurulu
- [ ] Android SDK 31 kurulu
- [ ] ANDROID_HOME ayarlandı
- [ ] `npm ci` çalıştırıldı
- [ ] Keystore oluşturuldu (release için)

## 📞 Yardım

Sorun yaşıyorsan:

1. `npm run lint` - Kod hatalarını kontrol et
2. `npm test` - Testlerin geçtiğini doğrula
3. `npm run check-routes` - Route'ları doğrula
4. [GitHub Issues](https://github.com/Shareup-dev/Shareup-Mobile-App-CLI/issues) - Sorun bildir

## 🔗 Faydalı Bağlantılar

- [React Native Docs](https://reactnative.dev/)
- [Xcode Download](https://developer.apple.com/xcode/)
- [Android Studio Download](https://developer.android.com/studio)
- [CocoaPods Guide](https://guides.cocoapods.org/)
- [Backend API Docs](./BACKEND_README.md)

---

**Not**: Bu rehber Mac kullanıcıları için hazırlanmıştır. Windows/Linux için farklı adımlar gerekebilir.
