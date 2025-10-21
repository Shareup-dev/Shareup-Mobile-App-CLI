// Minimal replacement for react-native/jest/mock to avoid parsing Flow/TS in node_modules during tests
// Keeps the runtime behavior Jest needs without type annotations
module.exports = function mock(moduleRef, factoryRef) {
  if (factoryRef === undefined) {
    jest.mock(moduleRef);
  } else {
    jest.mock(moduleRef, () => jest.requireActual(factoryRef));
  }
};
