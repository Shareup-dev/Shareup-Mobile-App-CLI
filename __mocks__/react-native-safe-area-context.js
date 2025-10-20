const React = require('react');

module.exports = {
  SafeAreaView: ({ children, ...props }) => React.createElement('SafeAreaView', props, children),
  SafeAreaProvider: ({ children }) => React.createElement('SafeAreaProvider', null, children),
  SafeAreaInsetsContext: {
    Consumer: ({ children }) => children({ top: 0, bottom: 0, left: 0, right: 0 }),
  },
};
