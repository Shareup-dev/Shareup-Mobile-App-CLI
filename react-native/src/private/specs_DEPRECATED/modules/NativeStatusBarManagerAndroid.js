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
    +DEFAULT_BACKGROUND_COLOR,
  };
  +setColor: (color, animated) => void;
  +setTranslucent: (translucent) => void;

  /**
   *  - statusBarStyles can be:
   *    - 'default'
   *    - 'dark-content'
   */
  +setStyle: (statusBarStyle?) => void;
  +setHidden: (hidden) => void;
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

  setColor(color, animated): void {
    NativeModule.setColor(color, animated);
  },

  setTranslucent(translucent): void {
    NativeModule.setTranslucent(translucent);
  },

  /**
   *  - statusBarStyles can be:
   *    - 'default'
   *    - 'dark-content'
   */
  setStyle(statusBarStyle?): void {
    NativeModule.setStyle(statusBarStyle);
  },

  setHidden(hidden): void {
    NativeModule.setHidden(hidden);
  },
};

export default NativeStatusBarManager;
