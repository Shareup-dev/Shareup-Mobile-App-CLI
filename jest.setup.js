// jest.setup.js - Jest initialization and React Native mocks

// Suppress console warnings/errors during tests
global.console = {
  ...console,
  warn: jest.fn(),
  error: jest.fn(),
};

// Mock LogBox
jest.mock('react-native/Libraries/LogBox/LogBox', () => ({
  install: jest.fn(),
  uninstall: jest.fn(),
  ignoreAllLogs: jest.fn(),
}));

// Set timeout for async tests
jest.setTimeout(10000);

