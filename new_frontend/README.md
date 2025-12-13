# ShareUpTime — New React Native Frontend (scaffold helper)

This folder contains helper scripts and configuration to create a new modern React Native CLI project (targeting 0.83+ or latest) and migrate the UI/UX, components, screens and assets from the existing repository into the new project.

What this contains:

- `bootstrap.sh` — script that bootstraps a new React Native CLI project using `npx react-native init`, installs core deps and copies helper configs.
- `migrate_components.js` — Node script to copy `app/components`, `app/screens`, `app/assets` into the new project and detect/handle case-insensitive duplicates.
- `.eslintrc.cjs`, `.prettierrc`, `.gitignore` — opinionated config files for the new project.
- `run_lint_fix.sh` — helper to run lint and auto-fix.

How to use (on your dev machine):

1. Ensure you have Node 20+, Java/Android toolchain and Xcode (for iOS) installed.
2. From this workspace root run (this will create a new RN project called `ShareupFrontend`):

```bash
cd new_frontend
sudo bash ./bootstrap.sh
```

3. After the bootstrap finishes, run the migration copy (this will copy files from the current repo into the new RN app `ShareupFrontend/app`):

```bash
node migrate_components.js ../
```

4. Open the newly created project and run Metro / Android / iOS in usual RN CLI way:

```bash
cd ShareupFrontend
npx react-native start
npx react-native run-android
npx react-native run-ios
```

Notes & cautions:
- The bootstrap script uses `npx react-native init` — it needs internet and native toolchain. If you prefer, run that command manually and then run the migration scripts.
- Migration script attempts to detect case-insensitive duplicate filenames and will rename duplicates by appending `_dupN` (so you can resolve them manually later). Always review changes before committing.
- This helper does not automatically convert JS -> TS. If you want TypeScript, run `npx react-native init` with the TypeScript template or convert later.

If you want, I can now run (prepare) the migration scripts and configs here. I will not run `npx react-native init` in this environment (it requires network/native toolchain). I will instead prepare everything so you can run a single `bootstrap.sh` on your machine or CI to create the new project and migrate code automatically.
