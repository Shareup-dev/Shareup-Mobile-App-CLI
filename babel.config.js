module.exports = {
  presets: ['module:metro-react-native-babel-preset'],
  plugins: [
    '@babel/plugin-transform-flow-strip-types',
    // Reanimated plugin temporarily commented for ESLint compatibility
    // ['react-native-reanimated/plugin', {
    //   globals: ['__scanCodes'],
    // }],
  ],
  env: {
    production: {
      plugins: [
        '@babel/plugin-transform-flow-strip-types',
        ['react-native-reanimated/plugin', {
          globals: ['__scanCodes'],
        }],
      ],
    },
  },
};
