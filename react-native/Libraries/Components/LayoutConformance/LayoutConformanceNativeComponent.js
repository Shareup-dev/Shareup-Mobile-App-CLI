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

const LayoutConformanceNativeComponent=
  NativeComponentRegistry.get('LayoutConformance', () => ({
    uiViewClassName: 'LayoutConformance',
    validAttributes{
      mode,
    },
  }));

export default LayoutConformanceNativeComponent;
