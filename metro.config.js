/**
 * Metro configuration for React Native
 * https://github.com/facebook/react-native
 *
 * @format
 */

const {getDefaultConfig, mergeConfig} = require('@react-native/metro-config');

const defaultConfig = getDefaultConfig(__dirname);

const config = {
  transformer: {
    babelTransformerPath:
      require.resolve('@react-native/metro-babel-transformer'),
    getTransformOptions: async () => ({
      transform: {
        experimentalImportSupport: false,
        inlineRequires: true,
      },
    }),
  },
  resolver: {
    // Ensure common JS and modern RN modules are resolved
    sourceExts: defaultConfig.resolver.sourceExts.concat(['cjs']),
    // If any node_module ships un-transpiled code in `src/`, allow Babel to handle it via babel.config overrides
  },
};

module.exports = mergeConfig(defaultConfig, config);
