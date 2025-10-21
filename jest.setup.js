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

// React Native 0.82.1 specific mocks
jest.mock('react-native/Libraries/EventEmitter/NativeEventEmitter');

// Global variables for React Native environment
global.FormData = FormData;
global.fetch = require('node-fetch');

// Set timeout for async tests
jest.setTimeout(15000);

