module.exports = {
  presets: ['@react-native/babel-preset'],
  plugins: [
    '@babel/plugin-transform-flow-strip-types',
    '@babel/plugin-transform-export-namespace-from',
    '@babel/plugin-proposal-optional-chaining',
    '@babel/plugin-proposal-nullish-coalescing-operator',
    'react-native-worklets/plugin',
  ],
  env: {
    production: {
      plugins: ['@babel/plugin-transform-flow-strip-types'],
    },
    test: {
      presets: ['@react-native/babel-preset'],
      plugins: ['@babel/plugin-transform-flow-strip-types'],
    },
  },
  overrides: [
    {
      test: /\.(ts|tsx)$/,
      presets: ['@babel/preset-typescript'],
    },
    {
      test: /\.(js|jsx)$/,
      exclude: /node_modules/,
      plugins: ['@babel/plugin-transform-flow-strip-types'],
    },
    {
      // Some react-native distributions contain src/ files that need transpilation
      test: /node_modules\/(react-native|@react-native)\/.*/,
      // Use metro preset for node_modules that contain modern syntax
      presets: ['module:@react-native/babel-preset'],
      plugins: ['@babel/plugin-transform-flow-strip-types'],
    },
  ],
};
