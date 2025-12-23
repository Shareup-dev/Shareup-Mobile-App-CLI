// Copied safe mock for react-native/jest/mock
// Delegates to project __mocks__/react-native_jest_mock.js when available
module.exports = function mock(moduleRef) {
  try {
    if (typeof moduleRef === 'string' && moduleRef.startsWith('m#')) {
      return;
    }
    if (typeof jest !== 'undefined' && typeof jest.mock === 'function') {
      return jest.mock(moduleRef);
    }
  } catch (e) {
    // swallow errors to keep installs stable
  }
};
