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
    SHORT,
    LONG,
    TOP,
    BOTTOM,
    CENTER,
  };
  +show: (message, duration) => void;
  +showWithGravity: (
    message,
    duration,
    gravity) => void;
  +showWithGravityAndOffset: (
    message,
    duration,
    gravity,
    xOffset,
    yOffset) => void;
}

export default (TurboModuleRegistry.getEnforcing<Spec>('ToastAndroid'));
