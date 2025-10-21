const React = require('react');

// Minimal mock of createStackNavigator used in tests.
function createStackNavigator() {
  const Navigator = ({ children, ...props }) => React.createElement('div', props, children);
  const Screen = ({ children, ...props }) => React.createElement('div', props, children);
  return { Navigator, Screen };
}

module.exports = { createStackNavigator };
