module.exports = {
  presets: ['module:metro-react-native-babel-preset'],
  plugins: [
    '@babel/plugin-transform-export-namespace-from',
    '@babel/plugin-proposal-class-properties',
    '@babel/plugin-proposal-private-methods',
    '@babel/plugin-proposal-optional-chaining',
    '@babel/plugin-proposal-nullish-coalescing-operator',
    'react-native-reanimated/plugin',
  ],
  env: {
    production: {
      plugins: ['@babel/plugin-transform-flow-strip-types'],
    },
    test: {
      presets: ['module:metro-react-native-babel-preset'],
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
    // Ensure node_modules react-native files with Flow/TypeScript mixes are
    // transformed correctly during tests. Include the metro preset so React
    // Native internals (Flow syntax) are parsed, and also include the
    // TypeScript preset to accept any TS-specific syntax used in some files.
    presets: ['module:metro-react-native-babel-preset', '@babel/preset-typescript'],
    plugins: ['@babel/plugin-transform-flow-strip-types'],
  }
);
