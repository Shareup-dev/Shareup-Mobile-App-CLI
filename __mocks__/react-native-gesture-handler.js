const React = require('react');

module.exports = {
  GestureHandlerRootView: ({ children, ...props }) => React.createElement('GestureHandlerRootView', props, children),
  PanGestureHandler: ({ children, ...props }) => React.createElement('PanGestureHandler', props, children),
  TapGestureHandler: ({ children, ...props }) => React.createElement('TapGestureHandler', props, children),
  State: {},
  Directions: { UP: 1, DOWN: 2, LEFT: 4, RIGHT: 8 },
};
