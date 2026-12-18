const {FlatCompat} = require('@eslint/eslintrc');
const compat = new FlatCompat({baseDirectory: __dirname});

// Files/folders to ignore (use `ignores` instead of `.eslintignore`)
const ignores = [
  'node_modules/**',
  'android/**',
  'ios/**',
  'shareuptime-backend/**',
  '.vscode/**',
  'build/**',
];

// Use a minimal set of extensions instead of the full @react-native-community
// config to avoid a known compatibility mismatch with certain
// @typescript-eslint plugin rule names (e.g. func-call-spacing) in some
// environments. Extend the `prettier` config (which only adjusts rules) and
// enable the react-native plugin. We avoid `plugin:prettier/recommended` so
// ESLint doesn't invoke Prettier's runtime API (incompatible with Prettier v3).

module.exports = [
  {ignores},
  ...compat.extends('prettier'),
  ...compat.extends('plugin:react-native/all'),

  // Temporary overrides: disable noisy style rules to focus lint on real issues.
  {
    files: ['**/*.js', '**/*.jsx', '**/*.ts', '**/*.tsx'],
    rules: {
      'react-native/no-inline-styles': 'off',
      'react-native/no-color-literals': 'off',
      'react-native/sort-styles': 'off',
      'react-native/no-unused-styles': 'off',
      // Keep raw-text off globally, but we'll re-enable it specifically for
      // app/screens and app/components below to find UI issues.
      'react-native/no-raw-text': 'off',
      // Allow unused vars that start with underscore (convention for unused params)
      'no-unused-vars': [
        'warn',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_',
          caughtErrorsIgnorePattern: '^_',
        },
      ],
    },
  },

  // Re-enable `no-raw-text` only for UI folders so we can fix them iteratively.
  {
    files: ['app/screens/**/*.js', 'app/components/**/*.js'],
    rules: {
      'react-native/no-raw-text': 'error',
    },
  },

  // Ensure TypeScript/TSX files are parsed by @typescript-eslint/parser
  {
    files: ['**/*.ts', '**/*.tsx'],
    languageOptions: {
      // The parser module itself (must expose parse/parseForESLint)
      parser: require('@typescript-eslint/parser'),
      parserOptions: {
        ecmaVersion: 2020,
        sourceType: 'module',
        ecmaFeatures: {jsx: true},
        // omit `project` to avoid requiring a tsconfig during lint runs
      },
    },
  },
];
