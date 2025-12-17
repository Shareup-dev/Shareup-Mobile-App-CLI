/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow
 * @format
 */

import * as TurboModuleRegistry from '../../../../Libraries/TurboModule/TurboModuleRegistry';

export interface Spec extends TurboModule {
  +getCurrentBoldTextState: (
    onSuccess: (isBoldTextEnabled) => void,
    onError: (error) => void,
  ) => void;
  +getCurrentGrayscaleState: (
    onSuccess: (isGrayscaleEnabled) => void,
    onError: (error) => void,
  ) => void;
  +getCurrentInvertColorsState: (
    onSuccess: (isInvertColorsEnabled) => void,
    onError: (error) => void,
  ) => void;
  +getCurrentReduceMotionState: (
    onSuccess: (isReduceMotionEnabled) => void,
    onError: (error) => void,
  ) => void;
  +getCurrentDarkerSystemColorsState?: (
    onSuccess: (isDarkerSystemColorsEnabled) => void,
    onError: (error) => void,
  ) => void;
  +getCurrentPrefersCrossFadeTransitionsState?: (
    onSuccess: (prefersCrossFadeTransitions) => void,
    onError: (error) => void,
  ) => void;
  +getCurrentReduceTransparencyState: (
    onSuccess: (isReduceTransparencyEnabled) => void,
    onError: (error) => void,
  ) => void;
  +getCurrentVoiceOverState: (
    onSuccess: (isScreenReaderEnabled) => void,
    onError: (error) => void,
  ) => void;
  +setAccessibilityContentSizeMultipliers: (JSMultipliers: {
    +extraSmall?,
    +small?,
    +medium?,
    +large?,
    +extraLarge?,
    +extraExtraLarge?,
    +extraExtraExtraLarge?,
    +accessibilityMedium?,
    +accessibilityLarge?,
    +accessibilityExtraLarge?,
    +accessibilityExtraExtraLarge?,
    +accessibilityExtraExtraExtraLarge?,
  }) => void;
  +setAccessibilityFocus: (reactTag) => void;
  +announceForAccessibility: (announcement) => void;
  +announceForAccessibilityWithOptions?: (
    announcement,
    options: {queue?: boolean},
  ) => void;
}

export default (TurboModuleRegistry.get<Spec>('AccessibilityManager'));
