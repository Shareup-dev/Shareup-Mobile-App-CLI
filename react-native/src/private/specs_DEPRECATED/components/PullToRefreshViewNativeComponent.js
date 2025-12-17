/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict-local
 * @format
 */




import codegenNativeCommands from '../../../../Libraries/Utilities/codegenNativeCommands';
import codegenNativeComponent from '../../../../Libraries/Utilities/codegenNativeComponent';
import * as React from 'react';

interface NativeCommands {
  +setNativeRefreshing: (
    viewRef,
    refreshing) => void;
}

export const Commands= codegenNativeCommands<NativeCommands>({
  supportedCommands: ['setNativeRefreshing'],
});

export default (codegenNativeComponent<PullToRefreshNativeProps>(
  'PullToRefreshView',
  {
    paperComponentName: 'RCTRefreshControl',
    excludedPlatforms: ['android'],
  },
));
