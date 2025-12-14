# macOS Setup — ShareUp Mobile (clean-rn)

Steps to clone and run the cleaned project on macOS (Intel or Apple Silicon):

1. Clone the repo and checkout the `clean-rn` branch:

```bash
git clone https://github.com/Shareup-dev/Shareup-Mobile-App-CLI.git
cd Shareup-Mobile-App-CLI
git checkout clean-rn
```

2. Install Node (20+) and CocoaPods. Recommended with Homebrew:

```bash
brew install node@20
sudo gem install cocoapods
```

3. Install JS deps and iOS pods:

```bash
npm ci
cd ios
pod install
cd ..
```

If you use Apple Silicon and encounter pod issues, try:

```bash
arch -x86_64 pod install
```

4. Start Metro and run the app:

```bash
npm start
# In another terminal:
npx react-native run-ios    # or open ios/ in Xcode and run
npx react-native run-android  # requires Android SDK set up
```

5. Notes
- We removed build artifacts and `node_modules` from the `clean-rn` branch to keep the branch small.
- If you need to rebuild native caches locally, run `npm ci` then `cd ios && pod install` on macOS.
- For Android builds, ensure Android SDK, NDK and Java are installed (recommended SDK 35+, NDK 25/27).

If you want, I can also produce a minimal `README.md` entry or a script that automates these steps.
