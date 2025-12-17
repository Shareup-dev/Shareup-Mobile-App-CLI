/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict
 * @format
 * @deprecated
 */

import * as TurboModuleRegistry from '../../../../Libraries/TurboModule/TurboModuleRegistry';

export interface Spec extends TurboModule {
  +createTimer: (
    callbackID,
    duration,
    jsSchedulingTime,
    repeats) => void;
  +deleteTimer: (timerID) => void;
  +setSendIdleEvents: (sendIdleEvents) => void;
}

export default (TurboModuleRegistry.get<Spec>('Timing'));
