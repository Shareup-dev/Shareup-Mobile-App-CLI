const { FlatCompat } = require('@eslint/eslintrc');
const compat = new FlatCompat({ baseDirectory: __dirname });

// Files/folders to ignore (use `ignores` instead of `.eslintignore`)
const ignores = ['node_modules/**', 'android/**', 'ios/**', 'shareuptime-backend/**', '.vscode/**', 'build/**'];

// Base config: prettier + react-native plugin via FlatCompat
const baseConfig = [
  ...compat.extends('prettier'),
  ...compat.extends('plugin:react-native/all'),
];

module.exports = {
  ignores,
  languageOptions: {
    ecmaVersion: 2020,
    sourceType: 'module',
    ecmaFeatures: { jsx: true },
  },
  plugins: {},
  // combine compat extends into the flat config's top-level
  ...baseConfig[0],
  ...(baseConfig[1] || {}),
  // overrides and rules
  overrides: [
    {
      files: ['**/*.js', '**/*.jsx', '**/*.ts', '**/*.tsx'],
      rules: {
        'react-native/no-inline-styles': 'off',
        'react-native/no-color-literals': 'off',
        'react-native/sort-styles': 'off',
        'react-native/no-unused-styles': 'off',
        // Keep raw-text off globally; we'll re-enable for UI folders below
        'react-native/no-raw-text': 'off',
      },
    },
    {
      files: ['app/screens/**/*.js', 'app/components/**/*.js'],
      rules: {
        'react-native/no-raw-text': 'error',
      },
    },
    {
      files: ['**/*.ts', '**/*.tsx'],
      languageOptions: {
        parser: require('@typescript-eslint/parser'),
        parserOptions: {
          ecmaVersion: 2020,
          sourceType: 'module',
          ecmaFeatures: { jsx: true },
        },
      },
    },
  ],
};
