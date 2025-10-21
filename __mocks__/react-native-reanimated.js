const React = require('react');

// Very small mock of react-native-reanimated for Jest environment.
const Reanimated = {
  Value: function (v) { this.value = v; },
  useSharedValue: (v) => ({ value: v }),
  useAnimatedStyle: () => ({}),
  withTiming: (v) => v,
  withSpring: (v) => v,
  runOnJS: (fn) => fn,
  cancelAnimation: () => {},
  Easing: { inOut: () => {} },
  default: {},
};

module.exports = Reanimated;
