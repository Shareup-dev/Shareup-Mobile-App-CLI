/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict
 * @format
 */

import * as TurboModuleRegistry from '../../../../Libraries/TurboModule/TurboModuleRegistry';

// TODO: Use proper enum types.


/*


  */

export interface Spec extends TurboModule {
  +checkPermission: (permission) => Promise<boolean>;
  +requestPermission: (permission) => Promise<PermissionStatus>;
  +shouldShowRequestPermissionRationale: (
    permission) => Promise<boolean>;
  +requestMultiplePermissions: (
    permissions) => Promise<{[permission], ...}>;
}

export default (TurboModuleRegistry.get<Spec>('PermissionsAndroid'));
