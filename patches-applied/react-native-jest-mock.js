/**
 * Lightweight JS shim to replace react-native/jest/mock.js during tests/builds
 * Contains plain JS (no Flow/TypeScript syntax) to avoid parser errors.
 */

function mock(moduleRef, factoryRef) {
  if (factoryRef === undefined) {
    jest.mock(deref(moduleRef));
  } else {
    const mockFactory = deref(factoryRef);
    jest.mock(deref(moduleRef), () => jest.requireActual(mockFactory));
  }
}

function deref(ref) {
  // ref is expected to be a string like 'm#module/path'
  return String(ref).substring(2);
}

module.exports = mock;
