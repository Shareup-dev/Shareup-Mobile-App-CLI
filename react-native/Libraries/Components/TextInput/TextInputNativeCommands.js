/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict-local
 * @format
 */

import * as React from 'react';

export interface TextInputNativeCommands {
  +focus: (viewRef) => void;
  +blur: (viewRef) => void;
  +setTextAndSelection: (
    viewRef,
    mostRecentEventCount,
    value, // in theory this is nullable
    start,
    end) => void;
}

const supportedCommands = ['focus', 'blur', 'setTextAndSelection'];

export default supportedCommands;
