/* eslint-env browser, es6, react-native */
/* eslint-disable no-undef */

// React Native globals - only set if not already defined
if (typeof global !== 'undefined') {
  if (!global.Toast) {
    global.Toast = () => {};
  }
  if (!global.Platform) {
    global.Platform = require('react-native').Platform;
  }
}
