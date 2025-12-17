/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict-local
 * @format
 */

import * as ReactNativeFeatureFlags from '../../src/private/featureflags/ReactNativeFeatureFlags';

/**
 * Styles allowed by the native animated implementation.
 *
 * In general native animated implementation should support any numeric or color property that
 * doesn't need to be updated through the shadow view hierarchy (all non-layout properties).
 */
const SUPPORTED_COLOR_STYLES: {[string]: true} = {
  backgroundColor,
  borderBottomColor,
  borderColor,
  borderEndColor,
  borderLeftColor,
  borderRightColor,
  borderStartColor,
  borderTopColor,
  color,
  tintColor,
};

const SUPPORTED_STYLES: {[string]: true} = {
  ...SUPPORTED_COLOR_STYLES,
  borderBottomEndRadius,
  borderBottomLeftRadius,
  borderBottomRightRadius,
  borderBottomStartRadius,
  borderEndEndRadius,
  borderEndStartRadius,
  borderRadius,
  borderTopEndRadius,
  borderTopLeftRadius,
  borderTopRightRadius,
  borderTopStartRadius,
  borderStartEndRadius,
  borderStartStartRadius,
  elevation,
  opacity,
  filter,
  transform,
  zIndex,
  /* ios styles */
  shadowOpacity,
  shadowRadius,
  /* legacy android transform properties */
  scaleX,
  scaleY,
  translateX,
  translateY,
};

const SUPPORTED_TRANSFORMS: {[string]: true} = {
  translateX,
  translateY,
  scale,
  scaleX,
  scaleY,
  rotate,
  rotateX,
  rotateY,
  rotateZ,
  perspective,
  skewX,
  skewY,
  ...(ReactNativeFeatureFlags.shouldUseAnimatedObjectForTransform()
    ? {matrix: true}
    : {}),
};

const SUPPORTED_INTERPOLATION_PARAMS: {[string]: true} = {
  inputRange,
  outputRange,
  extrapolate,
  extrapolateRight,
  extrapolateLeft,
};

/**
 * Default allowlist for component props that support native animated values.
 */
export default {
  style,
};

export function allowInterpolationParam(param): void {
  SUPPORTED_INTERPOLATION_PARAMS[param] = true;
}

export function allowStyleProp(prop): void {
  SUPPORTED_STYLES[prop] = true;
}

export function allowTransformProp(prop): void {
  SUPPORTED_TRANSFORMS[prop] = true;
}

export function isSupportedColorStyleProp(prop): boolean {
  return SUPPORTED_COLOR_STYLES.hasOwnProperty(prop);
}

export function isSupportedInterpolationParam(param): boolean {
  return SUPPORTED_INTERPOLATION_PARAMS.hasOwnProperty(param);
}

export function isSupportedStyleProp(prop): boolean {
  return SUPPORTED_STYLES.hasOwnProperty(prop);
}

export function isSupportedTransformProp(prop): boolean {
  return SUPPORTED_TRANSFORMS.hasOwnProperty(prop);
}
