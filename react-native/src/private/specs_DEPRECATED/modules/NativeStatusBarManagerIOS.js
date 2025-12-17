/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict
 * @format
 */

import * as TurboModuleRegistry from '../../../../Libraries/TurboModule/TurboModuleRegistry';

export interface Spec extends TurboModule {
  +getConstants: () => {
    +HEIGHT,
    +DEFAULT_BACKGROUND_COLOR?,
  };

  // TODO(T47754272) Can we remove this method?
  +getHeight: (callback: (result: {height: number}) => void) => void;
  +setNetworkActivityIndicatorVisible: (visible) => void;
  +addListener: (eventType) => void;
  +removeListeners: (count) => void;

  /**
   *  - statusBarStyles can be:
   *    - 'default'
   *    - 'dark-content'
   *    - 'light-content'
   */
  +setStyle: (statusBarStyle?, animated) => void;
  /**
   *  - withAnimation can be: 'none' | 'fade' | 'slide'
   */
  +setHidden: (hidden, withAnimation) => void;
}

const NativeModule = TurboModuleRegistry.getEnforcing<Spec>('StatusBarManager');
let constants = null;

const NativeStatusBarManager = {
  getConstants(): {
    +HEIGHT,
    +DEFAULT_BACKGROUND_COLOR?,
  } {
    if (constants == null) {
      constants = NativeModule.getConstants();
    }
    return constants;
  },

  // TODO(T47754272) Can we remove this method?
  getHeight(callback: (result: {height: number}) => void): void {
    NativeModule.getHeight(callback);
  },

  setNetworkActivityIndicatorVisible(visible): void {
    NativeModule.setNetworkActivityIndicatorVisible(visible);
  },

  addListener(eventType): void {
    NativeModule.addListener(eventType);
  },

  removeListeners(count): void {
    NativeModule.removeListeners(count);
  },

  /**
   *  - statusBarStyles can be:
   *    - 'default'
   *    - 'dark-content'
   *    - 'light-content'
   */
  setStyle(statusBarStyle?, animated): void {
    NativeModule.setStyle(statusBarStyle, animated);
  },

  /**
   *  - withAnimation can be: 'none' | 'fade' | 'slide'
   */
  setHidden(hidden, withAnimation): void {
    NativeModule.setHidden(hidden, withAnimation);
  },
};

export default NativeStatusBarManager;
