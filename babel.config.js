module.exports = {
  presets: [
    'module:metro-react-native-babel-preset',
    '@babel/preset-typescript',
  ],
  plugins: [
    // Keep general language plugins here. Flow/type stripping is applied
    // selectively via overrides to avoid parser conflicts with TypeScript.
    '@babel/plugin-transform-export-namespace-from',
    '@babel/plugin-proposal-class-properties',
    '@babel/plugin-proposal-private-methods',
    '@babel/plugin-proposal-optional-chaining',
    '@babel/plugin-proposal-nullish-coalescing-operator',
  ],
  env: {
    production: {
      plugins: [
        '@babel/plugin-transform-flow-strip-types',
        '@babel/plugin-transform-export-namespace-from',
        '@babel/plugin-proposal-class-properties',
        '@babel/plugin-proposal-private-methods',
        '@babel/plugin-proposal-optional-chaining',
        '@babel/plugin-proposal-nullish-coalescing-operator',
        // Reanimated plugin commented out to avoid test issues
        // 'react-native-reanimated/plugin',
      ],
    },
    test: {
      presets: [
        'module:metro-react-native-babel-preset',
        '@babel/preset-typescript',
      ],
      plugins: [
        '@babel/plugin-transform-flow-strip-types',
        '@babel/plugin-transform-export-namespace-from',
        '@babel/plugin-proposal-class-properties',
        '@babel/plugin-proposal-private-methods',
        '@babel/plugin-proposal-optional-chaining',
        '@babel/plugin-proposal-nullish-coalescing-operator',
      ],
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

// Additional overrides:
// - Apply Flow stripping to project JS/JSX files (exclude node_modules)
// - Apply TypeScript preset to files inside react-native package so bundler can parse TS `as` assertions
module.exports.overrides.push(
  {
    test: /\.(js|jsx)$/,
    exclude: /node_modules/,
    plugins: ['@babel/plugin-transform-flow-strip-types'],
  },
  {
    test: /node_modules\/react-native\/.*/,
    // For react-native package files, only strip Flow types. Applying the
    // TypeScript preset here caused parser conflicts for some shipped files.
    plugins: ['@babel/plugin-transform-flow-strip-types'],
  },
);

