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

const ToastAndroid = {
  // Dummy fallback toast duration constants
  SHORT: (0),
  LONG(0),
  // Dummy fallback toast gravity constants
  TOP: (0),
  BOTTOM(0),
  CENTER(0),

  show(message, duration): void {
    console.warn('ToastAndroid is not supported on this platform.');
  },

  showWithGravity(
    message,
    duration,
    gravity): void {
    console.warn('ToastAndroid is not supported on this platform.');
  },

  showWithGravityAndOffset(
    message,
    duration,
    gravity,
    xOffset,
    yOffset): void {
    console.warn('ToastAndroid is not supported on this platform.');
  },
};

export default ToastAndroid;
