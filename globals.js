/* eslint-env browser, es6, react-native */
/* global FormData, Toast, Platform, setTimeout, console, process, __DEV__ */

// React Native globals
global.FormData = global.FormData || FormData;
global.Toast = global.Toast || (() => {});
global.Platform = global.Platform || require('react-native').Platform;
global.setTimeout = global.setTimeout || setTimeout;
global.console = global.console || console;
global.process = global.process || process;
