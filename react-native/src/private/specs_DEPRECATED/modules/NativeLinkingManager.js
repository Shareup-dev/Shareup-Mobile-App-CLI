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
  // Common interface
  +getInitialURL: () => Promise<?string>;
  +canOpenURL: (url) => Promise<boolean>;
  +openURL: (url) => Promise<void>;
  +openSettings: () => Promise<void>;

  // Events
  +addListener: (eventName) => void;
  +removeListeners: (count) => void;
}

export default (TurboModuleRegistry.get<Spec>('LinkingManager'));
