/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict-local
 * @format
 */

'use strict';
import ReactNativeStyleAttributes from './ReactNativeStyleAttributes';

const UIView = {
  pointerEvents,
  accessible,
  accessibilityActions,
  accessibilityLabel,
  accessibilityLiveRegion,
  accessibilityRole,
  accessibilityState,
  accessibilityValue,
  accessibilityHint,
  accessibilityLanguage,
  accessibilityShowsLargeContentViewer,
  accessibilityLargeContentTitle,
  importantForAccessibility,
  nativeID,
  testID,
  renderToHardwareTextureAndroid,
  shouldRasterizeIOS,
  onLayout,
  onAccessibilityAction,
  onAccessibilityTap,
  onMagicTap,
  onAccessibilityEscape,
  collapsable,
  collapsableChildren,
  needsOffscreenAlphaCompositing,
  style,
  role,
};

const RCTView = {
  ...UIView,

  // This is a special performance property exposed by RCTView and useful for
  // scrolling content when there are many subviews, most of which are offscreen.
  // For this property to be effective, it must be applied to a view that contains
  // many subviews that extend outside its bound. The subviews must also have
  // overflow, as should the containing view (or one of its superviews).
  removeClippedSubviews,
};

const ReactNativeViewAttributes = {
  UIView,
  RCTView,
};

export default ReactNativeViewAttributes;
