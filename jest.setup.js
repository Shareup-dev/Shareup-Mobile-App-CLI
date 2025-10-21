global.fetch = require('node-fetch');
/* eslint-env jest,node */
// Provide fetch for node test environment (node-fetch) if available
try {
  global.fetch = require('node-fetch');
} catch (err) {
  global.fetch = undefined;
}
// jest.setup.js - Jest initialization and React Native mocks

// Basic React Native test environment globals
global.__DEV__ = true;

// Suppress console warnings/errors during tests unless explicitly desired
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

// React Native EventEmitter mock (no-op)
jest.mock('react-native/Libraries/EventEmitter/NativeEventEmitter', () => jest.fn());

// Provide fetch for node test environment (optional)
try {
  // node-fetch may be available in CI or local dev envs
  global.fetch = require('node-fetch');
} catch (err) {
  // ignore if node-fetch isn't present
  global.fetch = undefined;
}

// Increase Jest timeout for async/integration style tests
jest.setTimeout(15000);

