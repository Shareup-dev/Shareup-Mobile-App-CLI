// CI-friendly replacement for react-native/jest/mock
// Avoid resolving internal react-native virtual module names like 'm#...'
module.exports = function mock(moduleRef) {
  try {
    if (typeof moduleRef === 'string' && moduleRef.startsWith('m#')) {
      // no-op for internal react-native mappings used in their mock setup
      return;
    }
    // For normal module names delegate to jest.mock where appropriate
    if (typeof jest !== 'undefined' && typeof jest.mock === 'function') {
      return jest.mock(moduleRef);
    }
  } catch (e) {
    // swallow to keep CI stable; individual tests can set explicit mocks
  }
};
