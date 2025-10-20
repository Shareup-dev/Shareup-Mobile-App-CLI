const React = require('react');

function createBottomTabNavigator() {
  const Navigator = ({ children }) => React.createElement('Navigator', null, children);
  const Screen = ({ children }) => React.createElement('Screen', null, children);
  return function () {
    return { Navigator, Screen };
  }();
}

module.exports = { createBottomTabNavigator };
