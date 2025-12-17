/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict-local
 * @format
 */



import codegenNativeComponent from '../../../../Libraries/Utilities/codegenNativeComponent';

export default (codegenNativeComponent<InputAccessoryNativeProps>(
  'InputAccessory',
  {
    interfaceOnly,
    paperComponentName: 'RCTInputAccessoryView',
    excludedPlatforms: ['android'],
  },
));
