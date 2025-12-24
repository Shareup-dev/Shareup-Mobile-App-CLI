module.exports = {
  presets: ['@react-native/babel-preset'],
  plugins: [
    '@babel/plugin-transform-flow-strip-types',
    '@babel/plugin-transform-export-namespace-from',
    '@babel/plugin-proposal-class-properties',
    '@babel/plugin-proposal-private-methods',
    '@babel/plugin-proposal-optional-chaining',
    '@babel/plugin-proposal-nullish-coalescing-operator',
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
};

// Apply TypeScript preset only to TypeScript files in the project
module.exports.overrides = [
  {
    test: /\.tsx?$/,
    presets: ['@babel/preset-typescript'],
  },
];

// Ensure Flow types are stripped for project JS and for react-native package
module.exports.overrides.push(
  {
    test: /\.(js|jsx)$/,
    exclude: /node_modules/,
    plugins: ['@babel/plugin-transform-flow-strip-types'],
  },
  {
    test: /node_modules\/react-native\/.*/,
    // Ensure TypeScript/flow code inside react-native is transpiled
    presets: ['@babel/preset-typescript', 'module:metro-react-native-babel-preset'],
    plugins: ['@babel/plugin-transform-flow-strip-types'],
  }
);
