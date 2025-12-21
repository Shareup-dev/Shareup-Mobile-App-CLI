/**
 * Minimal, parser-safe mock for react-native/jest/mock
 */

export default function mock(moduleRef, factoryRef) {
  if (factoryRef === undefined) {
    jest.mock(deref(moduleRef));
  } else {
    const mockFactory = deref(factoryRef);
    jest.mock(deref(moduleRef), () => jest.requireActual(mockFactory));
  }
}

function deref(ref) {
  return String(ref).substring(2);
}
