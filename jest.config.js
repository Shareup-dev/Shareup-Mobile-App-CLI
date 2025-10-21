module.exports = {
  preset: 'react-native',
  testEnvironment: 'node',
  transformIgnorePatterns: [
    'node_modules/(?!(@react-native|react-native-.*|@react-navigation)/)',
  ],
  transform: {
    '^.+\\.jsx?$': 'babel-jest',
  },
};
