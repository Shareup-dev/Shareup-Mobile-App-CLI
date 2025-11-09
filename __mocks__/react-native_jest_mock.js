// Enhanced replacement for react-native/jest/mock to avoid parsing Flow/TS
// This provides a simpler mock function that Jest can use without type issues
module.exports = function mock(moduleRef) {
  // Simple pass-through - just register the mock with Jest
  return jest.mock(moduleRef);
};
