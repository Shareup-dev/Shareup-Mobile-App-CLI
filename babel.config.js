module.exports = {
  presets: [
    'module:metro-react-native-babel-preset',
    '@babel/preset-typescript',
  ],
  plugins: [
    '@babel/plugin-transform-flow-strip-types',
    '@babel/plugin-transform-export-namespace-from',
  ],
  env: {
    production: {
      plugins: [
        '@babel/plugin-transform-flow-strip-types',
        '@babel/plugin-transform-export-namespace-from',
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
      ],
    },
  },
};
