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

export interface Spec extends TurboModule {
  +getInitialURL: () => Promise<string>;
  +canOpenURL: (url) => Promise<boolean>;
  +openURL: (url) => Promise<void>;
  +openSettings: () => Promise<void>;
  +sendIntent: (
    action,
    extras: ?Array<{
      key,
      value, // TODO(T67672788): Union types are not type safe
      ...
    }>,
  ) => Promise<void>;
}

export default (TurboModuleRegistry.get<Spec>('IntentAndroid'));
