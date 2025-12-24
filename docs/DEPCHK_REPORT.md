# depcheck report

Generated: automated by cleanup script

Summary
-------

The `npx depcheck` scan reported the following possible unused dependencies (verify before removal):

- @types/react-native
- apisauce
- js-big-decimal
- jwt-decode
- react-native-emoji-selector
- react-native-get-location
- react-native-gifted-chat
- react-native-image-crop-picker
- react-native-iphone-x-helper
- react-native-linear-gradient
- react-native-push-notification
- react-native-screens
- react-native-swiper-flatlist
- react-native-use-keyboard-height
- react-native-worklets-core
- sockjs
- uuid

Missing dependencies detected (used in config/scripts but not listed in package.json):

- @eslint/eslintrc
- @eslint/js
- node-fetch
- @react-native/metro-babel-transformer
- glob
- @babel/plugin-transform-private-methods
- @babel/plugin-transform-export-default-from
- dotenv
- @bugsnag/expo
- @react-native-masked-view/masked-view

Notes & recommended next steps
------------------------------

1. Do NOT remove packages automatically. depcheck can produce false positives for React Native projects (dynamic requires, platform-specific imports, or packages referenced only in native code).
2. Review the "possible unused" list and confirm usage by grepping the codebase or running targeted tests.
3. For missing dependencies, add them to `devDependencies` or `dependencies` if the referenced scripts/configs require them (for CI, dev tooling, or runtime).
4. Suggested safe actions:
   - Run `npm prune` then `npm ci` on CI to ensure `node_modules` matches `package.json`.
   - Create a separate PR for each group of dependency removals to make it easy to revert.

If you'd like, I can create a follow-up PR that removes clearly unused packages (one-by-one), runs tests, and opens PRs for each removal.
