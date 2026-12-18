module.exports = {
  preset: 'react-native',
  testEnvironment: 'node',
  transformIgnorePatterns: [
    // Let babel-jest transform all node_modules that need it
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?|@react-navigation|react-native-vector-icons|react-native-image-picker|react-native-safe-area-context|react-native-screens|react-native-reanimated|react-native-gesture-handler|react-native-async-storage|@react-native-async-storage|@react-native-masked-view|socket\\.io-client)/)',
  ],
  transform: {
    '^.+\\.(js|jsx|ts|tsx)$': 'babel-jest',
  },
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
  moduleNameMapper: {
    '\\.(jpg|jpeg|png|gif|svg|ttf|woff|woff2)$':
      '<rootDir>/__mocks__/fileMock.js',
    '^react-native/jest/mock$': '<rootDir>/__mocks__/react-native_jest_mock.js',
    '^react-native/jest/mock\\.js$':
      '<rootDir>/__mocks__/react-native_jest_mock.js',
    '^react-native/jest/mock(.js)?$':
      '<rootDir>/__mocks__/react-native_jest_mock.js',
    '^react-native/jest/(.*)$': '<rootDir>/__mocks__/react-native_jest_mock.js',
    '^react-native-vector-icons/(.*)$':
      '<rootDir>/__mocks__/react-native-vector-icons.js',
    // Skip problematic Flow-typed modules in react-native
    // Note: do not remap all `react-native/*` to itself — allow specific mocks above to take effect
  },
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testMatch: ['**/__tests__/**/*.js', '**/?(*.)+(spec|test).js'],
  testPathIgnorePatterns: [
    '/node_modules/',
    '/android/',
    '/ios/',
    '/shareuptime-backend/',
  ],
  // Performance optimizations for React Native 0.82.1
  maxWorkers: 2,
  cache: true,
  collectCoverageFrom: [
    'app/**/*.{js,jsx,ts,tsx}',
    '!app/**/*.d.ts',
    '!app/**/index.{js,ts}',
  ],
};
