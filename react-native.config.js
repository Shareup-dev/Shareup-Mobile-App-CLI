module.exports = {
  project: {
    android: {
      // Android applicationId / package name used by the native project
      packageName: 'com.shareup',
    },
  },
  dependencies: {
    // Disable Flipper on iOS to avoid missing native FlipperKit headers
    'react-native-flipper': {
      platforms: {
        ios: null,
      },
    },
  },
};
