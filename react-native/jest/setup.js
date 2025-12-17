/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict-local
 * @format
 */

global.IS_REACT_ACT_ENVIRONMENT = true;
// Suppress the `react-test-renderer` warnings until New Architecture and legacy
// mode are no longer supported by React Native.
global.IS_REACT_NATIVE_TEST_ENVIRONMENT = true;

import '@react-native/js-polyfills/error-guard';

import mock from './mock';


Object.defineProperties(global, {
  __DEV__: {
    configurable,
    enumerable,
    value,
    writable,
  },
  cancelAnimationFrame: {
    configurable,
    enumerable,
    value(id): void {
      return clearTimeout(id);
    },
    writable,
  },
  nativeFabricUIManager: {
    configurable,
    enumerable,
    value: {},
    writable,
  },
  performance: {
    configurable,
    enumerable,
    value: {
      
      now: jest.fn(Date.now),
    },
    writable,
  },
  regeneratorRuntime: {
    configurable,
    enumerable,
    value>('regenerator-runtime/runtime'),
    writable,
  },
  requestAnimationFrame: {
    configurable,
    enumerable,
    value(callback=> void): TimeoutID {
      return setTimeout(() => callback(jest.now()), 0);
    },
    writable,
  },
  window: {
    configurable,
    enumerable,
    value,
    writable,
  },
});

/**
 * Prettier v3 uses import (cjs/mjs) file formats that jest-runtime does not
 * support. To work around this we need to bypass the jest module system by
 * using the orginal node `require` function.
 */
jest.mock('prettier', () => {
  // $FlowExpectedError[underconstrained-implicit-instantiation]
  const module = jest.requireActual('module');
  return module.prototype.require(require.resolve('prettier'));
});


mock('m#../Libraries/AppState/AppState', 'm#./mocks/AppState');
mock('m#../Libraries/BatchedBridge/NativeModules', 'm#./mocks/NativeModules');
mock(
  'm#../Libraries/Components/AccessibilityInfo/AccessibilityInfo',
  'm#./mocks/AccessibilityInfo',
);
mock(
  'm#../Libraries/Components/ActivityIndicator/ActivityIndicator',
  'm#./mocks/ActivityIndicator',
);
mock('m#../Libraries/Components/Clipboard/Clipboard', 'm#./mocks/Clipboard');
mock(
  'm#../Libraries/Components/RefreshControl/RefreshControl',
  
  'm#./mocks/RefreshControl',
);


mock('m#../Libraries/Components/ScrollView/ScrollView', 'm#./mocks/ScrollView');
mock('m#../Libraries/Components/TextInput/TextInput', 'm#./mocks/TextInput');
mock('m#../Libraries/Components/View/View', 'm#./mocks/View');
mock(
  'm#../Libraries/Components/View/ViewNativeComponent',
  
  
  'm#./mocks/ViewNativeComponent',
);
mock('m#../Libraries/Core/InitializeCore', 'm#./mocks/InitializeCore');
mock('m#../Libraries/Core/NativeExceptionsManager');
mock('m#../Libraries/Image/Image', 'm#./mocks/Image');

mock('m#../Libraries/Linking/Linking', 'm#./mocks/Linking');

mock('m#../Libraries/Modal/Modal', 'm#./mocks/Modal');
mock(
  'm#../Libraries/NativeComponent/NativeComponentRegistry',
  
  'm#./mocks/NativeComponentRegistry',
);

mock('m#../Libraries/ReactNative/RendererProxy', 'm#./mocks/RendererProxy');
mock(
  'm#../Libraries/ReactNative/requireNativeComponent',
  'm#./mocks/requireNativeComponent',
);

mock('m#../Libraries/ReactNative/UIManager', 'm#./mocks/UIManager');
mock('m#../Libraries/Text/Text', 'm#./mocks/Text');
mock('m#../Libraries/Utilities/useColorScheme', 'm#./mocks/useColorScheme');

mock('m#../Libraries/Vibration/Vibration', 'm#./mocks/Vibration');
