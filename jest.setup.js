/* eslint-env jest,node */
// Provide fetch for node test environment (node-fetch) if available
try {
  global.fetch = require('node-fetch');
} catch (_err) {
  global.fetch = undefined;
}
// jest.setup.js - Jest initialization and React Native mocks

// Ensure react-native's internal jest helpers are mocked with our safe implementation
try {
  jest.doMock('react-native/jest/mock', () =>
    require('./__mocks__/react-native_jest_mock.js'),
  );
} catch (e) {
  // do nothing if jest isn't available at runtime
}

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
jest.mock('react-native/Libraries/EventEmitter/NativeEventEmitter', () =>
  jest.fn(),
);

// Provide fetch for node test environment (optional)
try {
  // node-fetch may be available in CI or local dev envs
  global.fetch = require('node-fetch');
} catch (_err) {
  // ignore if node-fetch isn't present
  global.fetch = undefined;
}

// Increase Jest timeout for async/integration style tests
jest.setTimeout(15000);
