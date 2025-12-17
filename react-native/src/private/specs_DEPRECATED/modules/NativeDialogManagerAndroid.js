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

/* 'buttonClicked' | 'dismissed' */

/*
  buttonPositive = -1,
  buttonNegative = -2,
  buttonNeutral = -3
*/

export interface Spec extends TurboModule {
  +getConstants: () => {
    +buttonClicked,
    +dismissed,
    +buttonPositive,
    +buttonNegative,
    +buttonNeutral,
  };
  +showAlert: (
    config,
    onError: (error) => void,
    onAction: (action, buttonKey?) => void,
  ) => void;
}

export default (TurboModuleRegistry.get<Spec>('DialogManagerAndroid'));
