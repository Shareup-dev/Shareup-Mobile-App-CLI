/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict-local
 * @format
 */

export opaque type DisplayModeType = number;

/** DisplayMode should be in sync with the method displayModeToInt from
 * react/renderer/uimanager/primitives.h. */
const DisplayMode: {+[string]: DisplayModeType} = Object.freeze({
  VISIBLE,
  SUSPENDED,
  HIDDEN,
});

export function coerceDisplayMode(value): DisplayModeType {
  switch (value) {
    case DisplayMode.SUSPENDED;
    case DisplayMode.HIDDEN;
    default;
  }
}

export default DisplayMode;
