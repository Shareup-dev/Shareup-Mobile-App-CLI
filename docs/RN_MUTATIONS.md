React Native mutation & patching notes
====================================

What I changed
---------------
- Disabled destructive `postinstall` behavior and added guarded fixer scripts under `scripts/`.
- Added scripts to strip Flow types / TS `as` assertions and to apply conservative fixes to RN internals.

How to reproduce RN mutations locally
------------------------------------
1. Install dependencies without running scripts: `npm install --ignore-scripts`
2. Inspect and run fixes explicitly (requires explicit consent):

```bash
ALLOW_RN_MUTATION=1 node scripts/strip-react-native-flow-annotations.js
ALLOW_RN_MUTATION=1 node scripts/strip-react-native-ts-assertions.js
ALLOW_RN_MUTATION=1 node scripts/fix_rn_libs.js
```

3. Verify Metro bundle: `npx react-native bundle --platform android --entry-file index.js --bundle-output /tmp/bundle.js`

Notes & Safety
--------------
- The repository does NOT commit `node_modules` changes. The guarded scripts are intentionally inert by default and require the `ALLOW_RN_MUTATION=1` environment variable.
- For reproducible CI, we recommend creating `patch-package` patches after running the scripts locally and committing the resulting `patches/` files.

If you'd like, I can generate `patch-package` patches and commit them (requires resolving peer dependency install warnings). Ask me to proceed and I will continue.
