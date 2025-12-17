/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict-local
 * @format
 */


/** The actual type of the opaque NativeColorValue on Android platform */

export const PlatformColor = (...names)=> {
  /* $FlowExpectedError[incompatible-type]
   * LocalNativeColorValue is the actual type of the opaque NativeColorValue on Android platform */
  return ({resource_paths: names});
};

export const normalizeColorObject = (
  color)=> {
  /* $FlowExpectedError[incompatible-type]
   * LocalNativeColorValue is the actual type of the opaque NativeColorValue on Android platform */
  if ('resource_paths' in (color)) {
    return color;
  }
  return null;
};

export const processColorObject = (
  color)=> {
  return color;
};
