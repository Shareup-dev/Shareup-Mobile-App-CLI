/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict-local
 * @format
 */


import codegenNativeCommands from '../../Utilities/codegenNativeCommands';
import * as React from 'react';

interface NativeCommands {
  +flashScrollIndicators: (
    viewRef) => void;
  +scrollTo: (
    viewRef,
    x,
    y,
    animated) => void;
  +scrollToEnd: (
    viewRef,
    animated) => void;
  +zoomToRect: (
    viewRef,
    rect{
      x,
      y,
      width,
      height,
      animated?,
    },
    animated?) => void;
}

export default (codegenNativeCommands({
  supportedCommands: [
    'flashScrollIndicators',
    'scrollTo',
    'scrollToEnd',
    'zoomToRect',
  ],
}));
