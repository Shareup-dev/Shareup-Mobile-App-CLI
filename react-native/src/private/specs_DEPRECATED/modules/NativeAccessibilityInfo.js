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
  +isReduceMotionEnabled: (
    onSuccess: (isReduceMotionEnabled) => void,
  ) => void;
  +isInvertColorsEnabled?: (
    onSuccess: (isInvertColorsEnabled) => void,
  ) => void;
  +isHighTextContrastEnabled?: (
    onSuccess: (isHighTextContrastEnabled) => void,
  ) => void;
  +isTouchExplorationEnabled: (
    onSuccess: (isScreenReaderEnabled) => void,
  ) => void;
  +isAccessibilityServiceEnabled?: ?(
    onSuccess: (isAccessibilityServiceEnabled) => void,
  ) => void;
  +setAccessibilityFocus: (reactTag) => void;
  +announceForAccessibility: (announcement) => void;
  +getRecommendedTimeoutMillis?: (
    mSec,
    onSuccess: (recommendedTimeoutMillis) => void,
  ) => void;
  +isGrayscaleEnabled?: (
    onSuccess: (isGrayscaleEnabled) => void,
  ) => void;
}

export default (TurboModuleRegistry.get<Spec>('AccessibilityInfo'));
