const React = require('react');

function ReactNativeModal({ children, isVisible, style }) {
  return React.createElement('Modal', { 'data-visible': !!isVisible, style }, children);
}

module.exports = {
  ReactNativeModal,
  default: ReactNativeModal,
};
