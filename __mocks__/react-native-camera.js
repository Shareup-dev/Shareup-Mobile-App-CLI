const React = require('react');

const RNCamera = ({ children, ...props }) => React.createElement('div', props, children || null);

RNCamera.Constants = {
  Type: { back: 'back', front: 'front' },
  FlashMode: { off: 'off', on: 'on' },
};

module.exports = { RNCamera };
