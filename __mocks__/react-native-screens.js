// Minimal mock for react-native-screens used in tests
module.exports = {
  enableScreens: () => {},
  screensEnabled: () => false,
  // Provide a dummy default export object
  default: {
    enableScreens: () => {},
  },
};
