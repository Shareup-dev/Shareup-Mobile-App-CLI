const React = require('react');

const ProgressBar = ({ style }) => React.createElement('ProgressBar', { style });
const Colors = { blue500: '#2196F3' };
const Provider = ({ children }) => React.createElement('PaperProvider', null, children);

module.exports = {
  ProgressBar,
  Colors,
  Provider,
  DefaultTheme: {},
  DarkTheme: {},
  Surface: ({ children }) => React.createElement('Surface', null, children),
  Button: ({ children }) => React.createElement('Button', null, children),
};
