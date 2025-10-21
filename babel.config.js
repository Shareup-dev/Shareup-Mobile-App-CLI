module.exports = {
  presets: ['module:metro-react-native-babel-preset'],
  plugins: [
    '@babel/plugin-transform-flow-strip-types',
  ],
  env: {
    production: {
      plugins: [
        '@babel/plugin-transform-flow-strip-types',
        // Reanimated plugin only if needed
        // ['react-native-reanimated/plugin', {
        //   globals: ['__scanCodes'],
        // }],
      ],
    },
    test: {
      presets: ['module:metro-react-native-babel-preset'],
      plugins: [
        '@babel/plugin-transform-flow-strip-types',
      ],
    },
  },
};
