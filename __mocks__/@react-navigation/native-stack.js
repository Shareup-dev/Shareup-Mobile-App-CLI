const React = require('react');

function createNativeStackNavigator() {
  const Navigator = ({ children, ...props }) => React.createElement('div', props, children);
  const Screen = ({ children, ...props }) => React.createElement('div', props, children);
  return { Navigator, Screen };
}

module.exports = { createNativeStackNavigator };
