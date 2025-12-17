/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict-local
 * @format
 */


import * as NativeComponentRegistry from '../../NativeComponent/NativeComponentRegistry';
import codegenNativeCommands from '../../Utilities/codegenNativeCommands';
import {type ViewProps as Props} from './ViewPropTypes';

const ViewNativeComponent=
  NativeComponentRegistry.get('RCTView', () => ({
    uiViewClassName: 'RCTView',
  }));

interface NativeCommands {
  +hotspotUpdate: (viewRef, x, y) => void;
  +setPressed: (viewRef, pressed) => void;
}

export const Commands= codegenNativeCommands({
  supportedCommands: ['hotspotUpdate', 'setPressed'],
});

export default ViewNativeComponent;
