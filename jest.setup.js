// Jest setup for React Native project
// Provide mocks and setup required for react-native-reanimated and gesture handler

// react-native-reanimated is mocked via __mocks__/react-native-reanimated.js

// Provide a minimal mock for react-native/Libraries/Animated/NativeAnimatedHelper which some libs import
try {
  jest.mock('react-native/Libraries/Animated/NativeAnimatedHelper');
} catch (e) {}

// Set a noop for requestAnimationFrame in the test environment
global.requestAnimationFrame = function (cb) {
  return setTimeout(cb, 0);
};
