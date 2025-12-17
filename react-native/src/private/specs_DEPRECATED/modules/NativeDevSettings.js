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
  +reload: () => void;
  +reloadWithReason?: (reason) => void;
  +onFastRefresh?: () => void;
  +setHotLoadingEnabled: (isHotLoadingEnabled) => void;
  +setProfilingEnabled: (isProfilingEnabled) => void;
  +toggleElementInspector: () => void;
  +addMenuItem: (title) => void;
  +openDebugger?: () => void;

  // Events
  +addListener: (eventName) => void;
  +removeListeners: (count) => void;

  // iOS only.
  +setIsShakeToShowDevMenuEnabled: (enabled) => void;
}

export default (TurboModuleRegistry.getEnforcing<Spec>('DevSettings'));
