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
  +getConstants: () => I18nManagerConstants;
  allowRTL: (allowRTL) => void;
  forceRTL: (forceRTL) => void;
  swapLeftAndRightInRTL: (flipStyles) => void;
}

export default (TurboModuleRegistry.get<Spec>('I18nManager'));
