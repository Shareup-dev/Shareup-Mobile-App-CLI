const React = require('react');

module.exports = {
  // basic React exports
  ...React,
  // components as simple strings or functions
  View: 'View',
  Text: 'Text',
  Image: 'Image',
  TextInput: 'TextInput',
  TouchableOpacity: 'TouchableOpacity',
  TouchableWithoutFeedback: 'TouchableWithoutFeedback',
  ScrollView: 'ScrollView',
  FlatList: 'FlatList',
  SectionList: 'SectionList',
  StyleSheet: { create: (s) => s },
  Platform: { OS: 'ios', select: (obj) => (obj.ios ? obj.ios : obj.default) },
  NativeModules: {},
  UIManager: {
    getViewManagerConfig: (name) => {
      // Return a dummy config for native view managers used by navigation/elements
      if (!name) return null;
      return { Commands: {} };
    },
  },
  Dimensions: { get: () => ({ width: 320, height: 480 }) },
  Alert: { alert: () => {} },
  StatusBar: { currentHeight: 0 },
  Animated: {
    Value: function (v) { this._value = v; },
    timing: () => ({ start: (cb) => cb && cb() }),
    spring: () => ({ start: (cb) => cb && cb() }),
    sequence: () => ({ start: (cb) => cb && cb() }),
    createAnimatedComponent: (Comp) => Comp,
  },
  PixelRatio: { get: () => 2 },
};
