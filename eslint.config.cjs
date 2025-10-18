const { FlatCompat } = require('@eslint/eslintrc');
const compat = new FlatCompat({ baseDirectory: __dirname });

module.exports = [
  // use the react-native community ruleset
  ...compat.extends('@react-native-community'),
  ...compat.extends('plugin:react-native/all'),
];
