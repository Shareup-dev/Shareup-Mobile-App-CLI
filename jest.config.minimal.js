module.exports = {
  testEnvironment: 'node',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.simple.js'],
  testMatch: ['**/__tests__/**/*.js'],
  testPathIgnorePatterns: [
    '/node_modules/',
    '/android/',
    '/ios/',
    '/shareuptime-backend/',
  ],
  transformIgnorePatterns: ['node_modules/(?!(socket\\.io-client)/)'],
  // Skip React Native internal files completely
  modulePathIgnorePatterns: ['<rootDir>/node_modules/react-native/'],
  // Custom module mapping
  moduleNameMapper: {
    '\\.(jpg|jpeg|png|gif|svg|ttf|woff|woff2)$':
      '<rootDir>/__mocks__/fileMock.js',
    '^react-native$': '<rootDir>/__mocks__/react-native.js',
  },
  verbose: false,
  silent: true,
  maxWorkers: 1,
  // Don't use React Native preset to avoid Flow issues
  transform: {
    '^.+\\.(js|jsx)$': 'babel-jest',
  },
  moduleFileExtensions: ['js', 'jsx', 'json'],
};
