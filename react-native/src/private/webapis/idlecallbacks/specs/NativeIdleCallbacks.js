/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 *
 * @flow strict
 * @format
 */

import * as TurboModuleRegistry from '../../../../../Libraries/TurboModule/TurboModuleRegistry';

export opaque type IdleCallbackID = mixed;

export interface Spec extends TurboModule {
  +requestIdleCallback: (
    callback: (idleDeadline) => mixed,
    options?) => IdleCallbackID;
  +cancelIdleCallback: (handle) => void;
}

export default (TurboModuleRegistry.getEnforcing<Spec>(
  'NativeIdleCallbacksCxx',
));
