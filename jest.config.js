module.exports = {
  preset: 'react-native',
  testEnvironment: 'node',
  transformIgnorePatterns: [
    // Let babel-jest transform react-native internals and common RN scoped packages
    'node_modules/(?!(react-native|@react-native|@react-navigation|socket\\.io-client)/)'
  ],
    // Removed misplaced setup mapping
    // '^react-native/jest/setup$': '<rootDir>/__mocks__/react-native_jest_mock.js',
  transform: {
    '^.+\\.(js|jsx|ts|tsx)$': 'babel-jest',
  },
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
  moduleNameMapper: {
    '\\.(jpg|jpeg|png|gif|svg|ttf|woff|woff2)$': '<rootDir>/__mocks__/fileMock.js',
    '^react-native/jest/mock$': '<rootDir>/__mocks__/react-native_jest_mock.js',
    '^react-native/jest/mock\\.js$': '<rootDir>/__mocks__/react-native_jest_mock.js',
    '^react-native/jest/mock(.js)?$': '<rootDir>/__mocks__/react-native_jest_mock.js',
    '^react-native/jest/(.*)$': '<rootDir>/__mocks__/react-native_jest_mock.js',
    '^react-native-vector-icons/(.*)$': '<rootDir>/__mocks__/react-native-vector-icons.js',
    '^react-native/jest/setup$': '<rootDir>/__mocks__/react-native_jest_mock.js',
    // Skip problematic Flow-typed modules in react-native
    '^react-native/(.*)$': 'react-native/$1',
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
